import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getLongUrl } from "@/lib/apiUrls";
import { storeClicks } from "@/lib/apiClicks";
import { Loader2 } from "lucide-react";

const RedirectLink = () => {
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const handleRedirect = async () => {
      if (!id) return;

      try {
        const urlData = await getLongUrl(id);

        if (urlData) {
          await storeClicks({
            id: urlData.id,
            originalUrl: urlData.original_url,
          });
          // Redirect to the original URL
          window.location.href = urlData.original_url;
        } else {
          // URL not found, redirect to home
          window.location.href = "/";
        }
      } catch (error) {
        console.error("Error redirecting:", error);
        window.location.href = "/";
      }
    };

    handleRedirect();
  }, [id]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="text-muted-foreground">Redirecting you...</p>
    </div>
  );
};

export default RedirectLink;
