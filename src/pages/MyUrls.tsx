import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getUrls, UrlData, deleteUrl } from "@/lib/apiUrls";
import { getClicksForUrls, ClickData } from "@/lib/apiClicks";
import { useUrlState } from "@/context/UrlContext";
import CreateLinkDialog from "@/components/CreateLinkDialog";
import { Loader2, Search, LinkIcon, MousePointerClick, Copy, ExternalLink, Trash2 } from "lucide-react";
import { toast } from "sonner";

const MyUrls = () => {
  const { user } = useUrlState();
  const [urls, setUrls] = useState<UrlData[]>([]);
  const [clicks, setClicks] = useState<ClickData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const urlsData = await getUrls(user.id);
      setUrls(urlsData);

      if (urlsData.length > 0) {
        const urlIds = urlsData.map((url) => url.id);
        const clicksData = await getClicksForUrls(urlIds);
        setClicks(clicksData || []);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const filteredUrls = urls.filter((url) =>
    url.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getClickCount = (urlId: string) => {
    return clicks.filter((click) => click.url_id === urlId).length;
  };

  const handleCopy = async (url: UrlData) => {
    const shortUrl = url.custom_url || url.short_url;
    const fullShortUrl = `${window.location.origin}/${shortUrl}`;
    await navigator.clipboard.writeText(fullShortUrl);
    toast.success("Link copied to clipboard!");
  };

  const handleDelete = async (urlId: string) => {
    setDeletingId(urlId);
    try {
      await deleteUrl(urlId);
      toast.success("Link deleted successfully");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete link");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My URLs</h1>
          <p className="text-muted-foreground mt-1">
            Create and manage your shortened links
          </p>
        </div>
        <CreateLinkDialog onSuccess={fetchData} />
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search links..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card border-border"
        />
      </div>

      {/* Links List */}
      {filteredUrls.length === 0 ? (
        <div className="border border-dashed border-border rounded-xl p-12 text-center">
          <LinkIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No links yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first short link to get started
          </p>
          <CreateLinkDialog onSuccess={fetchData} />
        </div>
      ) : (
        <div className="space-y-3">
          {filteredUrls.map((url) => {
            const shortUrl = url.custom_url || url.short_url;
            const fullShortUrl = `${window.location.origin}/${shortUrl}`;
            
            return (
              <div 
                key={url.id}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{url.title}</p>
                  <a 
                    href={fullShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    {fullShortUrl}
                  </a>
                  <p className="text-sm text-muted-foreground truncate">{url.original_url}</p>
                </div>
                
                <div className="flex items-center gap-2 ml-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mr-2">
                    <MousePointerClick className="h-4 w-4" />
                    <span>{getClickCount(url.id)}</span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopy(url)}
                    className="h-9 w-9"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="h-9 w-9"
                  >
                    <a href={fullShortUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(url.id)}
                    disabled={deletingId === url.id}
                    className="h-9 w-9 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyUrls;