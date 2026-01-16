import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UrlData, deleteUrl } from "@/lib/apiUrls";
import { Copy, Trash2, ExternalLink, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

interface UrlCardProps {
  url: UrlData;
  clickCount: number;
  onDelete: () => void;
}

const UrlCard = ({ url, clickCount, onDelete }: UrlCardProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const shortUrl = url.custom_url || url.short_url;
  const fullShortUrl = `${window.location.origin}/${shortUrl}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullShortUrl);
    toast.success("Link copied to clipboard!");
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteUrl(url.id);
      toast.success("Link deleted successfully");
      onDelete();
    } catch (error) {
      toast.error("Failed to delete link");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="glass hover:border-primary/50 transition-all duration-300 group animate-fade-in">
      <CardContent className="p-4 flex gap-4">
        {url.qr && (
          <div className="flex-shrink-0">
            <img 
              src={url.qr} 
              alt="QR Code" 
              className="h-20 w-20 rounded-lg bg-white p-1 object-contain"
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <Link 
              to={`/link/${url.id}`} 
              className="text-lg font-semibold hover:text-primary transition-colors truncate"
            >
              {url.title}
            </Link>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <BarChart3 className="h-4 w-4" />
              <span>{clickCount} clicks</span>
            </div>
          </div>
          
          <a 
            href={fullShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium flex items-center gap-1 text-sm"
          >
            {fullShortUrl}
            <ExternalLink className="h-3 w-3" />
          </a>
          
          <p className="text-muted-foreground text-sm truncate">
            {url.original_url}
          </p>
          
          <p className="text-xs text-muted-foreground">
            {new Date(url.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="h-8 w-8 hover:text-primary"
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={isDeleting}
            className="h-8 w-8 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default UrlCard;
