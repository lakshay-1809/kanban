import { Layers, Users, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Multiple boards",
    description: "Separate boards for different projects, classes, or teams.",
  },
  {
    icon: Users,
    title: "Built for collaboration",
    description: "Share boards with teammates and track work together.",
  },
  {
    icon: Zap,
    title: "Fast & focused",
    description: "No bloat. Open the app, see your tasks, get to work.",
  },
  {
    icon: Shield,
    title: "Private by default",
    description: "Your tasks are yours. Share only when you choose to.",
  },
];

const Features = () => {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Everything you need, nothing you don't
          </h2>
          <p className="text-muted-foreground text-lg">
            Intentionally simple. Surprisingly capable.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/20">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <f.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
