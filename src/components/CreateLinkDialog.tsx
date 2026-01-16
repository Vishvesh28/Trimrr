import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createUrl } from "@/lib/apiUrls";
import { useUrlState } from "@/context/UrlContext";
import { toast } from "sonner";
import { Plus, Loader2, LinkIcon } from "lucide-react";

interface CreateLinkDialogProps {
  onSuccess?: () => void;
}

const CreateLinkDialog = ({ onSuccess }: CreateLinkDialogProps) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [longUrl, setLongUrl] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUrlState();
  const navigate = useNavigate();
  const qrRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("You must be logged in to create a link");
      return;
    }

    if (!title || !longUrl) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate URL format and protocol
    try {
      const parsed = new URL(longUrl);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        toast.error("Only HTTP and HTTPS URLs are allowed");
        return;
      }
    } catch {
      toast.error("Please enter a valid URL");
      return;
    }

    // Validate lengths (matches database constraints)
    if (longUrl.length > 2048) {
      toast.error("URL is too long (max 2048 characters)");
      return;
    }

    if (title.length > 200) {
      toast.error("Title is too long (max 200 characters)");
      return;
    }

    // Validate custom URL format if provided
    if (customUrl && !/^[a-zA-Z0-9_-]+$/.test(customUrl)) {
      toast.error("Custom URL can only contain letters, numbers, dashes, and underscores");
      return;
    }

    if (customUrl && customUrl.length > 50) {
      toast.error("Custom URL is too long (max 50 characters)");
      return;
    }

    setLoading(true);

    try {
      // Generate QR code as blob
      const svg = qrRef.current?.querySelector("svg");
      if (!svg) throw new Error("QR code not found");

      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      const blob = await new Promise<Blob>((resolve, reject) => {
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx?.drawImage(img, 0, 0);
          canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error("Failed to create blob"));
          }, "image/png");
        };
        img.onerror = reject;
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
      });

      const result = await createUrl(
        {
          title,
          longUrl,
          customUrl: customUrl || undefined,
          user_id: user.id,
        },
        blob
      );

      toast.success("Link created successfully!");
      setOpen(false);
      setTitle("");
      setLongUrl("");
      setCustomUrl("");
      onSuccess?.();
      
      if (result[0]) {
        navigate(`/link/${result[0].id}`);
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create link";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Create Link
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <LinkIcon className="h-5 w-5 text-primary" />
            Create New Link
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="My awesome link"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-muted"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="longUrl">Long URL *</Label>
            <Input
              id="longUrl"
              placeholder="https://example.com/very/long/url"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              className="bg-muted"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="customUrl">Custom Short URL (optional)</Label>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-sm whitespace-nowrap">
                {window.location.origin}/
              </span>
              <Input
                id="customUrl"
                placeholder="my-link"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                className="bg-muted"
              />
            </div>
          </div>

          {longUrl && (
            <div className="flex justify-center p-4 bg-white rounded-lg" ref={qrRef}>
              <QRCode value={longUrl} size={150} />
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Link"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateLinkDialog;