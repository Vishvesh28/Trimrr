import { supabase } from "@/integrations/supabase/client";
import { sanitizeError, getDatabaseErrorMessage } from "@/lib/errorHandler";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

export interface UrlData {
  id: string;
  user_id: string;
  title: string;
  original_url: string;
  short_url: string;
  custom_url: string | null;
  qr: string | null;
  created_at: string;
}

export async function getUrls(user_id: string): Promise<UrlData[]> {
  const { data, error } = await supabase
    .from("urls")
    .select("*")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });

  if (error) {
    throw sanitizeError(error, "Unable to load your links. Please try again.");
  }

  return data as UrlData[];
}

export async function getUrl({ id, user_id }: { id: string; user_id: string }): Promise<UrlData> {
  const { data, error } = await supabase
    .from("urls")
    .select("*")
    .eq("id", id)
    .eq("user_id", user_id)
    .single();

  if (error) {
    throw sanitizeError(error, "Link not found or you don't have access to it.");
  }

  return data as UrlData;
}

export async function getLongUrl(id: string): Promise<{ id: string; original_url: string } | null> {
  // Use the secure RPC function that only returns id and original_url
  // This prevents exposing user_id, title, qr, and other sensitive metadata
  const { data, error } = await supabase
    .rpc('get_redirect_url', { lookup_id: id })
    .maybeSingle();

  if (error) {
    console.error("Error fetching short link:", error);
    return null;
  }

  return data;
}

interface CreateUrlParams {
  title: string;
  longUrl: string;
  customUrl?: string;
  user_id: string;
}

// Generate cryptographically secure random short URL
const generateShortUrl = (): string => {
  const uuid = crypto.randomUUID().replace(/-/g, '');
  // Use 8 chars for better collision resistance
  return uuid.substring(0, 8);
};

export async function createUrl(
  { title, longUrl, customUrl, user_id }: CreateUrlParams,
  qrcode: Blob
): Promise<UrlData[]> {
  // Check custom URL availability first (before uploading QR code)
  if (customUrl) {
    const { data: existingCustom } = await supabase
      .from("urls")
      .select("custom_url")
      .eq("custom_url", customUrl)
      .maybeSingle();
    
    if (existingCustom) {
      throw new Error(`Custom URL '${customUrl}' is already taken. Please choose another.`);
    }
  }

  // Generate cryptographically secure short URL with collision check
  let short_url = generateShortUrl();
  let attempts = 0;
  const maxAttempts = 5;

  while (attempts < maxAttempts) {
    const { data: existingShort } = await supabase
      .from("urls")
      .select("short_url")
      .eq("short_url", short_url)
      .maybeSingle();
    
    if (!existingShort) break;
    
    short_url = generateShortUrl();
    attempts++;
  }

  if (attempts === maxAttempts) {
    throw new Error("Unable to generate unique short URL. Please try again.");
  }

  const fileName = `qr-${short_url}`;

  const { error: storageError } = await supabase.storage
    .from("qrs")
    .upload(fileName, qrcode);

  if (storageError) throw new Error("Failed to upload QR code. Please try again.");

  const qr = `${supabaseUrl}/storage/v1/object/public/qrs/${fileName}`;

  const { data, error } = await supabase
    .from("urls")
    .insert([
      {
        title,
        user_id,
        original_url: longUrl,
        custom_url: customUrl || null,
        short_url,
        qr,
      },
    ])
    .select();

  if (error) {
    // Clean up QR code on failure
    await supabase.storage.from("qrs").remove([fileName]);
    
    throw sanitizeError(error, getDatabaseErrorMessage(error));
  }

  return data as UrlData[];
}

export async function deleteUrl(id: string): Promise<void> {
  // First, get the URL data to find the QR code for cleanup
  const { data: urlData, error: fetchError } = await supabase
    .from("urls")
    .select("short_url")
    .eq("id", id)
    .single();

  if (fetchError) {
    throw sanitizeError(fetchError, "Unable to find link. It may have been deleted.");
  }

  // Delete from database (cascades to clicks due to FK constraint)
  const { error } = await supabase.from("urls").delete().eq("id", id);

  if (error) {
    throw sanitizeError(error, "Unable to delete link. Please try again.");
  }

  // Clean up QR code from storage to prevent orphaned files
  if (urlData?.short_url) {
    const fileName = `qr-${urlData.short_url}`;
    const { error: storageError } = await supabase.storage
      .from("qrs")
      .remove([fileName]);
    
    if (storageError && import.meta.env.DEV) {
      // Log but don't throw - URL is already deleted from database
      console.warn('Failed to delete QR code:', storageError);
    }
  }
}
