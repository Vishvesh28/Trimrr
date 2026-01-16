import { UAParser } from "ua-parser-js";
import { supabase } from "@/integrations/supabase/client";
import { sanitizeError, getDatabaseErrorMessage } from "@/lib/errorHandler";

export interface ClickData {
  id: string;
  url_id: string;
  city: string | null;
  country: string | null;
  device: string | null;
  created_at: string;
}

export async function getClicksForUrls(urlIds: string[]): Promise<ClickData[] | null> {
  const { data, error } = await supabase
    .from("clicks")
    .select("*")
    .in("url_id", urlIds);

  if (error) {
    if (import.meta.env.DEV) {
      console.error("Error fetching clicks:", error);
    }
    return null;
  }

  return data as ClickData[];
}

export async function getClicksForUrl(url_id: string): Promise<ClickData[]> {
  const { data, error } = await supabase
    .from("clicks")
    .select("*")
    .eq("url_id", url_id);

  if (error) {
    throw sanitizeError(error, "Unable to load statistics. Please try again.");
  }

  return data as ClickData[];
}

const parser = new UAParser();

/**
 * Validates that a URL is safe to redirect to (only http/https protocols)
 */
const isValidRedirectUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

export const storeClicks = async ({ id, originalUrl }: { id: string; originalUrl: string }) => {
  // Validate URL before any operations - prevent open redirect attacks
  if (!isValidRedirectUrl(originalUrl)) {
    console.error("Invalid redirect URL protocol");
    window.location.href = "/";
    return;
  }

  try {
    const res = parser.getResult();
    const device = res.device.type || "desktop";

    let city = "Unknown";
    let country = "Unknown";
    
    try {
      const response = await fetch("https://ipapi.co/json", {
        signal: AbortSignal.timeout(3000)
      });
      if (response.ok) {
        const locationData = await response.json();
        city = locationData.city || "Unknown";
        country = locationData.country_name || "Unknown";
      }
    } catch {
      // Silently fail - location tracking is non-critical
    }

    // Use secure RPC function with rate limiting instead of direct insert
    await supabase.rpc('record_click', {
      p_url_id: id,
      p_city: city,
      p_country: country,
      p_device: device,
    });

    window.location.href = originalUrl;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error("Error recording click:", error);
    }
    window.location.href = originalUrl;
  }
};
