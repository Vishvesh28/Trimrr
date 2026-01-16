import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useUrlState } from "@/context/UrlContext";
import { 
  LinkIcon, 
  BarChart3, 
  Shield, 
  ArrowRight, 
  Sparkles,
  TrendingUp,
  Globe
} from "lucide-react";

const Landing = () => {
  const [longUrl, setLongUrl] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated } = useUrlState();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/auth");
    }
  };

  const features = [
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Real-time Analytics",
      description: "Track every click with detailed insights on location, devices, and referrers.",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Custom Domains",
      description: "Use your own branded domain for professional, trustworthy short links.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Enterprise Security",
      description: "Bank-level encryption and privacy controls to protect your data.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 flex flex-col items-center text-center overflow-hidden">
        {/* Gradient background overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">
              Simplify your links
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 max-w-4xl animate-fade-in">
            Make every link{" "}
            <span className="text-primary">count</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-in">
            Transform long, ugly URLs into clean, trackable links. Get real-time
            analytics and boost your click-through rates.
          </p>

          <form 
            onSubmit={handleSubmit}
            className="w-full max-w-xl mx-auto mb-6 animate-fade-in"
          >
            <div className="flex items-center gap-2 p-2 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-2 pl-3 flex-1">
                <LinkIcon className="h-5 w-5 text-muted-foreground" />
                <Input
                  type="url"
                  placeholder="Paste your long URL here..."
                  value={longUrl}
                  onChange={(e) => setLongUrl(e.target.value)}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
                />
              </div>
              <Button type="submit" className="gap-2 bg-primary hover:bg-primary/90">
                Shorten
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>

          <p className="text-sm text-muted-foreground animate-fade-in">
            No signup required. Free forever.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why choose Trimrr?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to manage links like a pro
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto rounded-2xl p-12 text-center bg-gradient-to-r from-primary to-chart-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
            Ready to get started?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Join thousands of marketers and creators using Trimrr.
          </p>
          <Button 
            variant="secondary"
            size="lg"
            onClick={() => navigate("/auth")}
            className="gap-2 bg-background text-foreground hover:bg-background/90"
          >
            Create free account
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Landing;