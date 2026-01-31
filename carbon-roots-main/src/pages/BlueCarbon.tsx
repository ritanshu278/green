import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Waves, ExternalLink } from "lucide-react";
import blueCarbonHero from "@/assets/blue-carbon-hero.jpg";

const BlueCarbon = () => {
  const handleRedirect = () => {
    // Open the CARBON4_L_6 project - it's running on port 8083 or 8084
    window.open('http://localhost:8083', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-earth">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={blueCarbonHero}
            alt="Mangrove ecosystem"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-carbon-dark/80 via-blue-carbon-dark/60 to-blue-carbon-dark/90" />
        </div>

        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-2 text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-secondary-foreground/20 backdrop-blur-sm mb-6 animate-float">
            <Waves className="w-10 h-10 text-secondary-foreground" />
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold text-secondary-foreground mb-6 animate-fade-up">
            Blue Carbon
          </h1>
          
          <p className="text-xl md:text-2xl text-secondary-foreground/80 max-w-3xl mx-auto mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Coastal & Marine Carbon Credits Platform
          </p>

          {/* Redirect Button */}
          <button
            onClick={handleRedirect}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-blue text-secondary-foreground font-semibold shadow-blue hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span>Launch Blue Carbon Platform</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Blockchain Carbon Credit Trading Platform
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              NGO-driven conservation of mangroves, wetlands, and oceanic carbon sinks with blockchain verification
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-2xl bg-blue-carbon-light/50 border border-blue-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  NGO Registration
                </h3>
                <p className="text-muted-foreground">
                  Register conservation areas with comprehensive documentation
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-blue-carbon-light/50 border border-blue-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Blockchain Trading
                </h3>
                <p className="text-muted-foreground">
                  Secure carbon credit transactions with smart contracts
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-blue-carbon-light/50 border border-blue-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Marine Conservation
                </h3>
                <p className="text-muted-foreground">
                  Protect coastal ecosystems and marine carbon sinks
                </p>
              </div>
            </div>

            {/* Alternative Access Methods */}
            <div className="bg-muted/50 rounded-2xl p-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Alternative Access
              </h3>
              <p className="text-muted-foreground mb-4">
                If the platform doesn't open automatically, you can access it directly at:
              </p>
              <div className="space-y-2">
                <code className="bg-background px-4 py-2 rounded-lg text-sm block">
                  http://localhost:8083
                </code>
                <p className="text-xs text-muted-foreground">
                  Or navigate to: D:\GREEN\CARBON4_L_6
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlueCarbon;
