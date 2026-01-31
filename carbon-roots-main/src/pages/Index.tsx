import { Link } from "react-router-dom";
import { Leaf, Waves, ArrowRight, Shield, Globe, Cpu } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import greenCarbonHero from "@/assets/green-carbon-hero.jpg";
import blueCarbonHero from "@/assets/blue-carbon-hero.jpg";
import flowchart from "@/assets/carbon-flowchart.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-earth">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroBackground}
            alt="Nature landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="text-center mb-16 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-card/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-sm text-primary-foreground/90 font-medium">
                Blockchain-Verified Carbon Credits
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Carbon Credit
              <br />
              <span className="text-gradient-hero bg-clip-text text-transparent bg-gradient-to-r from-green-carbon-light via-accent to-blue-carbon-light">
                Infrastructure
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 font-light">
              Government-controlled, blockchain-verified carbon credit system that converts 
              land, ecology, and farmer activity into long-term financial security.
            </p>

            <div className="flex items-center justify-center gap-3 text-primary-foreground/60 text-sm">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>Transparent Verification</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                <span>AI Policy Insights</span>
              </div>
            </div>
          </div>

          {/* Carbon Type Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Green Carbon Card */}
            <Link
              to="/green-carbon"
              className="group carbon-card carbon-card-green animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="absolute inset-0 opacity-20">
                <img
                  src={greenCarbonHero}
                  alt="Green farmland"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                    <Leaf className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <ArrowRight className="w-6 h-6 text-primary-foreground/60 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
                
                <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
                  Green Carbon
                </h2>
                
                <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                  Agricultural land-based carbon credits for farmers. Register your land, 
                  capture carbon through sustainable farming practices.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm">
                    Farmer Registration
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm">
                    Land Verification
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm">
                    Crop Tracking
                  </span>
                </div>
              </div>
            </Link>

            {/* Blue Carbon Card */}
            <Link
              to="/blue-carbon"
              className="group carbon-card carbon-card-blue animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="absolute inset-0 opacity-20">
                <img
                  src={blueCarbonHero}
                  alt="Mangrove ecosystem"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                    <Waves className="w-8 h-8 text-secondary-foreground" />
                  </div>
                  <ArrowRight className="w-6 h-6 text-secondary-foreground/60 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
                
                <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-3">
                  Blue Carbon
                </h2>
                
                <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
                  Coastal and marine ecosystem carbon credits. Protect mangroves, 
                  wetlands, and oceanic carbon sinks through NGO partnerships.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-secondary-foreground/20 text-secondary-foreground text-sm">
                    NGO Registration
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary-foreground/20 text-secondary-foreground text-sm">
                    Mangrove Protection
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary-foreground/20 text-secondary-foreground text-sm">
                    Wetland Conservation
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse-soft">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-primary-foreground/50 animate-bounce" />
          </div>
        </div>
      </section>

      {/* System Flowchart Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Complete System Flow
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              End-to-end blockchain-verified carbon credit infrastructure from farmer registration to corporate marketplace
            </p>
          </div>

          <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-card border border-border">
            <img
              src={flowchart}
              alt="Carbon Credit System Flowchart"
              className="w-full h-auto"
            />
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-8 rounded-2xl bg-green-carbon-light/50">
              <div className="w-14 h-14 rounded-xl bg-gradient-green flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Blockchain Verified
              </h3>
              <p className="text-muted-foreground">
                Immutable land registry with soulbound NFTs
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-accent/20">
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Globe className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Government Controlled
              </h3>
              <p className="text-muted-foreground">
                Regulated marketplace with transparent verification
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-blue-carbon-light/50">
              <div className="w-14 h-14 rounded-xl bg-gradient-blue flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                AI-Powered Insights
              </h3>
              <p className="text-muted-foreground">
                Policy simulation engine with ML predictions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-muted/50">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">
            Carbon Credit Infrastructure • Blockchain-Verified • Government Regulated
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
