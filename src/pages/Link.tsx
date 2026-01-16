import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUrl, UrlData, deleteUrl } from "@/lib/apiUrls";
import { getClicksForUrl, ClickData } from "@/lib/apiClicks";
import { useUrlState } from "@/context/UrlContext";
import LocationStats from "@/components/LocationStats";
import DeviceStats from "@/components/DeviceStats";
import { toast } from "sonner";
import {
  Loader2,
  ArrowLeft,
  Copy,
  Trash2,
  ExternalLink,
  MousePointerClick,
  Calendar,
  Globe,
  Smartphone,
  Download,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const Link = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUrlState();
  const navigate = useNavigate();

  const [url, setUrl] = useState<UrlData | null>(null);
  const [clicks, setClicks] = useState<ClickData[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id || !user) return;

      try {
        const urlData = await getUrl({ id, user_id: user.id });
        setUrl(urlData);

        const clicksData = await getClicksForUrl(id);
        setClicks(clicksData);
      } catch (error) {
        console.error("Error fetching link:", error);
        toast.error("Failed to load link data");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, user, navigate]);

  const handleCopy = async () => {
    if (!url) return;
    const shortUrl = url.custom_url || url.short_url;
    await navigator.clipboard.writeText(`${window.location.origin}/${shortUrl}`);
    toast.success("Link copied to clipboard!");
  };

  const handleDelete = async () => {
    if (!url) return;

    setDeleting(true);
    try {
      await deleteUrl(url.id);
      toast.success("Link deleted successfully");
      navigate("/dashboard");
    } catch {
      toast.error("Failed to delete link");
    } finally {
      setDeleting(false);
    }
  };

  const handleDownloadQR = () => {
    if (!url?.qr) return;
    const a = document.createElement("a");
    a.href = url.qr;
    a.download = `qr-${url.short_url}.png`;
    a.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!url) {
    return null;
  }

  const shortUrl = url.custom_url || url.short_url;
  const fullShortUrl = `${window.location.origin}/${shortUrl}`;

  // Prepare clicks over time chart data
  const clicksByDate = clicks.reduce((acc: Record<string, number>, click) => {
    const date = new Date(click.created_at).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(clicksByDate).map(([date, count]) => ({
    date,
    clicks: count,
  }));

  return (
    <div className="py-8 space-y-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/dashboard")}
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Button>

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Link Details */}
        <div className="flex-1 space-y-6">
          <div className="animate-fade-in">
            <h1 className="text-3xl font-display font-bold mb-2">{url.title}</h1>
            <a
              href={fullShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium flex items-center gap-1 text-lg"
            >
              {fullShortUrl}
              <ExternalLink className="h-4 w-4" />
            </a>
            <p className="text-muted-foreground mt-2 break-all">
              Redirects to: {url.original_url}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 animate-fade-in">
            <Button variant="gradient" onClick={handleCopy} className="gap-2">
              <Copy className="h-4 w-4" />
              Copy Link
            </Button>
            <Button
              variant="outline"
              onClick={handleDownloadQR}
              disabled={!url.qr}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download QR
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
              className="gap-2"
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              Delete
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 gap-4 animate-fade-in">
            <Card className="glass">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/20">
                  <MousePointerClick className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Clicks</p>
                  <p className="text-2xl font-display font-bold">{clicks.length}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="glass">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/20">
                  <Calendar className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="text-lg font-semibold">
                    {new Date(url.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* QR Code */}
        {url.qr && (
          <Card className="glass w-full lg:w-auto animate-fade-in">
            <CardContent className="p-6 flex items-center justify-center">
              <img
                src={url.qr}
                alt="QR Code"
                className="h-48 w-48 rounded-lg bg-white p-2"
              />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Clicks Over Time Chart */}
      {chartData.length > 0 && (
        <Card className="glass animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MousePointerClick className="h-5 w-5 text-primary" />
              Clicks Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(222, 47%, 8%)",
                    border: "1px solid hsl(217, 33%, 17%)",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="clicks"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Location & Device Stats */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="glass animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Location Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <LocationStats clicks={clicks} />
          </CardContent>
        </Card>

        <Card className="glass animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-primary" />
              Device Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DeviceStats clicks={clicks} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Link;
