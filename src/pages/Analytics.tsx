import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { getUrls, UrlData } from "@/lib/apiUrls";
import { getClicksForUrls, ClickData } from "@/lib/apiClicks";
import { useUrlState } from "@/context/UrlContext";
import { Loader2, MousePointerClick, Globe, Smartphone, BarChart3 } from "lucide-react";

const Analytics = () => {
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

  const hasData = clicks.length > 0;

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
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track performance and gain insights for your links
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="p-3 rounded-xl bg-muted w-fit mb-4">
              <MousePointerClick className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">Click Analytics</h3>
            <p className="text-sm text-muted-foreground">Track clicks over time</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="p-3 rounded-xl bg-muted w-fit mb-4">
              <Globe className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">Geographic Data</h3>
            <p className="text-sm text-muted-foreground">See where visitors come from</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="p-3 rounded-xl bg-muted w-fit mb-4">
              <Smartphone className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">Device Breakdown</h3>
            <p className="text-sm text-muted-foreground">Mobile vs desktop traffic</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Content */}
      {hasData ? (
        <div className="grid gap-6">
          {/* Click distribution by country */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Top Countries</h3>
              <div className="space-y-3">
                {Object.entries(
                  clicks.reduce((acc: Record<string, number>, click) => {
                    const country = click.country || "Unknown";
                    acc[country] = (acc[country] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([country, count]) => (
                    <div key={country} className="flex items-center justify-between">
                      <span className="text-sm">{country}</span>
                      <span className="text-sm text-muted-foreground">{count} clicks</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Device distribution */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Device Types</h3>
              <div className="space-y-3">
                {Object.entries(
                  clicks.reduce((acc: Record<string, number>, click) => {
                    const device = click.device || "Unknown";
                    acc[device] = (acc[device] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .map(([device, count]) => (
                    <div key={device} className="flex items-center justify-between">
                      <span className="text-sm capitalize">{device}</span>
                      <span className="text-sm text-muted-foreground">{count} clicks</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="border border-dashed border-border rounded-xl p-12 text-center">
          <div className="p-4 rounded-xl bg-muted w-fit mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No analytics data yet</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Once your links start getting clicks, you'll see detailed analytics and insights here
          </p>
        </div>
      )}
    </div>
  );
};

export default Analytics;