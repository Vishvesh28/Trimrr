import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUrls, UrlData } from "@/lib/apiUrls";
import { getClicksForUrls, ClickData } from "@/lib/apiClicks";
import { useUrlState } from "@/context/UrlContext";
import CreateLinkDialog from "@/components/CreateLinkDialog";
import { Loader2, LinkIcon, MousePointerClick, TrendingUp, Users } from "lucide-react";

const Dashboard = () => {
  const { user } = useUrlState();
  const [urls, setUrls] = useState<UrlData[]>([]);
  const [clicks, setClicks] = useState<ClickData[]>([]);
  const [loading, setLoading] = useState(true);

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

  const totalClicks = clicks.length;
  const totalLinks = urls.length;
  const avgClicks = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : "0";
  
  // Get unique visitors (simplified - counting unique device/country combinations)
  const uniqueVisitors = new Set(clicks.map(c => `${c.device}-${c.country}`)).size;

  // Get recent links (last 5)
  const recentLinks = urls.slice(0, 5);

  const getClickCount = (urlId: string) => {
    return clicks.filter((click) => click.url_id === urlId).length;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your link performance at a glance
          </p>
        </div>
        <CreateLinkDialog onSuccess={fetchData} />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Links</p>
                <p className="text-3xl font-bold">{totalLinks}</p>
              </div>
              <div className="p-3 rounded-xl bg-muted">
                <LinkIcon className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-primary/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Clicks</p>
                <p className="text-3xl font-bold">{totalClicks}</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/20">
                <MousePointerClick className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Clicks/Link</p>
                <p className="text-3xl font-bold">{avgClicks}</p>
              </div>
              <div className="p-3 rounded-xl bg-primary/20">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Unique Visitors</p>
                <p className="text-3xl font-bold">{uniqueVisitors}</p>
              </div>
              <div className="p-3 rounded-xl bg-muted">
                <Users className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Links */}
      <Card className="bg-card border-border">
        <CardHeader className="border-b border-border">
          <CardTitle className="text-lg font-semibold">Recent Links</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {recentLinks.length === 0 ? (
            <div className="p-12 text-center">
              <LinkIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No links yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first short link to get started
              </p>
              <CreateLinkDialog onSuccess={fetchData} />
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentLinks.map((url) => (
                <Link 
                  key={url.id}
                  to={`/link/${url.id}`}
                  className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium truncate">{url.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{url.original_url}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground ml-4">
                    <MousePointerClick className="h-4 w-4" />
                    <span>{getClickCount(url.id)} clicks</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;