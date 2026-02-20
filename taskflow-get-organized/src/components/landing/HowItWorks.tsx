import { ClipboardList, MoveHorizontal, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Create tasks",
    description: "Add tasks to your board with titles, tags, and priorities. Keep everything in one place.",
  },
  {
    icon: MoveHorizontal,
    title: "Move across stages",
    description: "Drag tasks from Todo to In Progress to Done. Your board reflects your actual workflow.",
  },
  {
    icon: BarChart3,
    title: "Track progress",
    description: "See what's done, what's blocked, and what needs attention — at a glance.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 lg:py-28 border-t border-border">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Three steps to clarity
          </h2>
          <p className="text-muted-foreground text-lg">
            No onboarding required. Create a board and start tracking in under a minute.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="group relative rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-secondary">
                <step.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="mb-1 text-xs font-mono text-muted-foreground">0{i + 1}</div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
