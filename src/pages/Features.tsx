import { Card, CardContent } from "@/components/ui/card";
import { 
  LinkIcon, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe, 
  Clock, 
  QrCode, 
  Smartphone 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <LinkIcon className="h-6 w-6" />,
      title: "Custom Short Links",
      description: "Create memorable, branded URLs that reflect your identity and boost click rates.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Advanced Analytics",
      description: "Deep insights into click patterns, geographic data, device types, and referral sources.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Enterprise Security",
      description: "SSL encryption, malware detection, and complete privacy protection for all links.",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Sub-50ms redirects powered by our edge network spanning 200+ global locations.",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Custom Domains",
      description: "Connect your own domain for fully branded short links that build trust.",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Smart Expiration",
      description: "Set auto-expiring links for campaigns, limited offers, or time-sensitive content.",
    },
    {
      icon: <QrCode className="h-6 w-6" />,
      title: "QR Code Generator",
      description: "Generate beautiful QR codes for any link with custom colors and logos.",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile Deep Links",
      description: "Route users to the right app store or open directly in mobile apps.",
    },
  ];

  return (
    <div className="py-12 space-y-16">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-6">
          Features
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Everything you need
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Powerful tools to shorten, track, and optimize every link you share
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Card 
            key={index} 
            className="bg-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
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
    </div>
  );
};

export default Features;