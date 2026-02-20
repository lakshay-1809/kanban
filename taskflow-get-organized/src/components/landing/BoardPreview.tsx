const columns = [
  {
    title: "Todo",
    color: "bg-muted-foreground",
    tasks: [
      { title: "Research API integrations", tag: "Research", tagColor: "text-accent" },
      { title: "Design settings page", tag: "Design", tagColor: "text-primary" },
    ],
  },
  {
    title: "In Progress",
    color: "bg-primary",
    tasks: [
      { title: "Build authentication flow", tag: "Dev", tagColor: "text-primary" },
      { title: "Write unit tests for core", tag: "Testing", tagColor: "text-accent" },
    ],
  },
  {
    title: "Done",
    color: "bg-accent",
    tasks: [
      { title: "Set up project repository", tag: "Setup", tagColor: "text-muted-foreground" },
      { title: "Create database schema", tag: "Dev", tagColor: "text-primary" },
      { title: "Deploy staging environment", tag: "DevOps", tagColor: "text-accent" },
    ],
  },
];

const BoardPreview = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Your workflow, visualized
          </h2>
          <p className="text-muted-foreground text-lg">
            Drag tasks between columns. See your progress at a glance.
          </p>
        </div>

        <div className="mx-auto max-w-5xl rounded-xl border border-border bg-card p-6 shadow-glow">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-destructive/60" />
            <div className="h-3 w-3 rounded-full bg-accent/40" />
            <div className="h-3 w-3 rounded-full bg-primary/40" />
            <span className="ml-3 text-sm font-medium text-muted-foreground font-mono">project-board</span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className="rounded-lg bg-secondary/50 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${col.color}`} />
                  <span className="text-sm font-semibold text-foreground">{col.title}</span>
                  <span className="ml-auto text-xs text-muted-foreground font-mono">{col.tasks.length}</span>
                </div>
                <div className="space-y-2.5">
                  {col.tasks.map((task) => (
                    <div
                      key={task.title}
                      className="rounded-md border border-border bg-card p-3 transition-colors hover:border-primary/30"
                    >
                      <p className="text-sm font-medium text-foreground mb-2">{task.title}</p>
                      <span className={`text-xs font-mono ${task.tagColor}`}>{task.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BoardPreview;
