import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink/10 via-background to-blue/10" />
        
        {/* Animated Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue/20 rounded-full blur-3xl animate-pulse delay-700" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-slide-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">AI-Powered Career Growth</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Your Career,{" "}
            <span className="gradient-text">
              Simplified
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Discover perfect job matches, learn in-demand skills, and plan your growth journey with transparent AI recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 gradient-pink-blue border-0 hover:opacity-90 transition-opacity">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-20 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="glass-card rounded-3xl p-6 text-left hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-pink/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Job Matching</h3>
              <p className="text-muted-foreground">
                Find roles that match your skills with transparent scoring and clear explanations.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 text-left hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-blue/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized Learning</h3>
              <p className="text-muted-foreground">
                Curated resources to strengthen your skills and bridge knowledge gaps.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 text-left hover:scale-105 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Your Growth</h3>
              <p className="text-muted-foreground">
                Weekly micro-goals and progress tracking to keep you motivated.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
