import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Calendar, Clock } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string;
  categoryId: string;
}

interface ProjectDetailDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  if (!project) return null;

  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysRemaining = calculateDaysRemaining(project.deadline);

  const getUrgencyColor = (days: number) => {
    if (days < 0) return "destructive";
    if (days <= 3) return "destructive";
    if (days <= 7) return "default";
    return "secondary";
  };

  const getUrgencyText = (days: number) => {
    if (days < 0) return "Overdue";
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    return `${days} days`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="flex-1">{project.name}</DialogTitle>
            <Badge variant={getUrgencyColor(daysRemaining)}>
              {getUrgencyText(daysRemaining)}
            </Badge>
          </div>
          <DialogDescription className="sr-only">
            Project details and deadline information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Deadline: {formatDate(project.deadline)}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                {daysRemaining < 0
                  ? `Overdue by ${Math.abs(daysRemaining)} days`
                  : daysRemaining === 0
                  ? "Due today"
                  : `${daysRemaining} days remaining`}
              </span>
            </div>
          </div>

          {project.description && (
            <div className="space-y-2">
              <h3>Description</h3>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="whitespace-pre-wrap">{project.description}</p>
              </div>
            </div>
          )}

          {!project.description && (
            <div className="text-muted-foreground text-center py-4">
              No description provided for this project.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
