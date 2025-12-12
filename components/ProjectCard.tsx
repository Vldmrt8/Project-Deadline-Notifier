import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Trash, Edit, AlertCircle } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string;
  categoryId: string;
}

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onView: (project: Project) => void;
}

export function ProjectCard({ project, onEdit, onDelete, onView }: ProjectCardProps) {
  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div 
          className="flex-1 min-w-0 cursor-pointer" 
          onClick={() => onView(project)}
        >
          <div className="flex items-center gap-2 mb-2">
            <h3 className="truncate">{project.name}</h3>
            <Badge variant={getUrgencyColor(daysRemaining)}>
              {getUrgencyText(daysRemaining)}
            </Badge>
          </div>
          
          {project.description && (
            <p className="text-muted-foreground mb-3 line-clamp-2">
              {project.description}
            </p>
          )}
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(project.deadline)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(project)}
            className="h-8 w-8"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(project.id)}
            className="h-8 w-8 text-destructive hover:text-destructive"
          >
            <Trash className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {daysRemaining < 0 && (
        <div className="mt-3 flex items-center gap-2 text-destructive bg-destructive/10 p-2 rounded">
          <AlertCircle className="w-4 h-4" />
          <span>This project is overdue by {Math.abs(daysRemaining)} days</span>
        </div>
      )}
    </Card>
  );
}
