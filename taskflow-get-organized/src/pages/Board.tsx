import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, MoreHorizontal, ArrowLeft, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ColumnId = "todo" | "in-progress" | "done";

interface Task {
  id: string;
  title: string;
  description: string;
  tag: string;
  column: ColumnId;
  createdAt: Date;
}

const COLUMNS: { id: ColumnId; title: string; dotClass: string }[] = [
  { id: "todo", title: "Todo", dotClass: "bg-muted-foreground" },
  { id: "in-progress", title: "In Progress", dotClass: "bg-primary" },
  { id: "done", title: "Done", dotClass: "bg-accent" },
];

const TAG_OPTIONS = ["Dev", "Design", "Research", "Testing", "DevOps", "Setup", "Bug"];

const initialTasks: Task[] = [
  { id: "1", title: "Research API integrations", description: "Look into REST and GraphQL options", tag: "Research", column: "todo", createdAt: new Date() },
  { id: "2", title: "Design settings page", description: "Create wireframes for user settings", tag: "Design", column: "todo", createdAt: new Date() },
  { id: "3", title: "Build authentication flow", description: "Implement login and signup", tag: "Dev", column: "in-progress", createdAt: new Date() },
  { id: "4", title: "Write unit tests for core", description: "Cover critical business logic", tag: "Testing", column: "in-progress", createdAt: new Date() },
  { id: "5", title: "Set up project repository", description: "Initialize repo with proper structure", tag: "Setup", column: "done", createdAt: new Date() },
  { id: "6", title: "Create database schema", description: "Define tables and relationships", tag: "Dev", column: "done", createdAt: new Date() },
];

const Board = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addToColumn, setAddToColumn] = useState<ColumnId>("todo");
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newTag, setNewTag] = useState("Dev");

  const moveTask = (taskId: string, toColumn: ColumnId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, column: toColumn } : t))
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const addTask = () => {
    if (!newTitle.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      description: newDescription.trim(),
      tag: newTag,
      column: addToColumn,
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, task]);
    setNewTitle("");
    setNewDescription("");
    setNewTag("Dev");
    setAddDialogOpen(false);
  };

  const openAddDialog = (columnId: ColumnId) => {
    setAddToColumn(columnId);
    setAddDialogOpen(true);
  };

  const getTagColor = (tag: string) => {
    const map: Record<string, string> = {
      Dev: "text-primary",
      Design: "text-primary",
      Research: "text-accent",
      Testing: "text-accent",
      DevOps: "text-accent",
      Setup: "text-muted-foreground",
      Bug: "text-destructive",
    };
    return map[tag] || "text-muted-foreground";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container flex h-14 items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="text-sm font-semibold text-foreground font-mono">project-board</h1>
          <span className="ml-auto text-xs text-muted-foreground font-mono">
            {tasks.length} tasks
          </span>
        </div>
      </header>

      {/* Board */}
      <main className="container py-6">
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const columnTasks = tasks.filter((t) => t.column === col.id);
            return (
              <div key={col.id} className="rounded-lg bg-secondary/50 p-4">
                {/* Column header */}
                <div className="mb-4 flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${col.dotClass}`} />
                  <span className="text-sm font-semibold text-foreground">{col.title}</span>
                  <span className="ml-auto text-xs text-muted-foreground font-mono">
                    {columnTasks.length}
                  </span>
                </div>

                {/* Tasks */}
                <div className="space-y-2.5">
                  {columnTasks.map((task) => {
                    const otherColumns = COLUMNS.filter((c) => c.id !== col.id);
                    return (
                      <div
                        key={task.id}
                        className="rounded-md border border-border bg-card p-3 transition-colors hover:border-primary/30"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-foreground">{task.title}</p>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                                <MoreHorizontal className="h-3.5 w-3.5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {otherColumns.map((target) => (
                                <DropdownMenuItem
                                  key={target.id}
                                  onClick={() => moveTask(task.id, target.id)}
                                >
                                  <div className={`mr-2 h-2 w-2 rounded-full ${target.dotClass}`} />
                                  Move to {target.title}
                                </DropdownMenuItem>
                              ))}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => deleteTask(task.id)}
                              >
                                <Trash2 className="mr-2 h-3.5 w-3.5" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        {task.description && (
                          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                            {task.description}
                          </p>
                        )}
                        <span className={`mt-2 inline-block text-xs font-mono ${getTagColor(task.tag)}`}>
                          {task.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Add task button */}
                <Button
                  variant="ghost"
                  className="mt-3 w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
                  onClick={() => openAddDialog(col.id)}
                >
                  <Plus className="h-4 w-4" />
                  <span className="text-sm">Add task</span>
                </Button>
              </div>
            );
          })}
        </div>
      </main>

      {/* Add Task Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Add task to{" "}
              {COLUMNS.find((c) => c.id === addToColumn)?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <Input
              placeholder="Task title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />
            <Textarea
              placeholder="Description (optional)"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={3}
            />
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setNewTag(tag)}
                  className={`rounded-md border px-3 py-1 text-xs font-mono transition-colors ${
                    newTag === tag
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={addTask} disabled={!newTitle.trim()}>
              Add Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Board;
