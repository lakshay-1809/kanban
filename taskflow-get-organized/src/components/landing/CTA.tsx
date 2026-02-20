import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container">
        <div className="relative mx-auto max-w-3xl rounded-2xl border border-border bg-card p-10 text-center sm:p-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-primary/8 blur-[100px]" />
          
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Ready to get organized?
            </h2>
            <p className="mb-8 text-muted-foreground text-lg max-w-md mx-auto">
              Create your first board in seconds. Free to start, no credit card required.
            </p>
            <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 px-10 shadow-glow">
              Start for free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
