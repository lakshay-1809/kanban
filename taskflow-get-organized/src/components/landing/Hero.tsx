import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
      
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground opacity-0 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Simple task management for teams & individuals
          </div>
          
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground opacity-0 animate-fade-in-delay-1 sm:text-5xl lg:text-6xl">
            Organize your work,<br />
            <span className="text-gradient">ship things faster</span>
          </h1>
          
          <p className="mb-10 text-lg leading-relaxed text-muted-foreground opacity-0 animate-fade-in-delay-2 sm:text-xl max-w-xl mx-auto">
            A Kanban board that gets out of your way. Create tasks, drag them across stages, and track progress — no clutter.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-delay-3">
            <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 px-8 shadow-glow">
              Get started free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary px-8">
              See how it works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
