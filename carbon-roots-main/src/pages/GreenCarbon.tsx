import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Leaf, ExternalLink } from "lucide-react";
import greenCarbonHero from "@/assets/green-carbon-hero.jpg";

const GreenCarbon = () => {
  const handleRedirect = () => {
    // Open the green-ledger-india project - it's running on port 8082
    window.open('http://localhost:8082', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-earth">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={greenCarbonHero}
            alt="Green farmland"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-carbon-dark/80 via-green-carbon-dark/60 to-green-carbon-dark/90" />
        </div>

        {/* Back Button */}
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary-foreground/20 backdrop-blur-sm mb-6 animate-float">
            <Leaf className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 animate-fade-up">
            Green Carbon
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Agricultural Carbon Credits Platform
          </p>

          {/* Redirect Button */}
          <button
            onClick={handleRedirect}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-green text-primary-foreground font-semibold shadow-green hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span>Launch Green Carbon Platform</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Government Carbon Credit Admin Portal
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Manage farmer registrations, verify carbon credits, and oversee the agricultural carbon credit ecosystem
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-2xl bg-green-carbon-light/50 border border-green-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Farmer Management
                </h3>
                <p className="text-muted-foreground">
                  Register and manage farmer profiles with land verification
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-green-carbon-light/50 border border-green-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Credit Verification
                </h3>
                <p className="text-muted-foreground">
                  Approve and mint carbon credits with blockchain verification
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-green-carbon-light/50 border border-green-carbon/20">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  AI Insights
                </h3>
                <p className="text-muted-foreground">
                  Policy simulation and analytics for better decision making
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
                  http://localhost:8082
                </code>
                <p className="text-xs text-muted-foreground">
                  Or navigate to: D:\GREEN\green-ledger-india-aeb2162e-main
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GreenCarbon;
