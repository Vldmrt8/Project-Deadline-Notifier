import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface Category {
  id: string;
  name: string;
}

interface CategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (category: Omit<Category, "id"> | Category) => void;
  editCategory?: Category | null;
}

export function CategoryDialog({
  open,
  onOpenChange,
  onSave,
  editCategory,
}: CategoryDialogProps) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editCategory) {
      setName(editCategory.name);
    } else {
      setName("");
    }
  }, [editCategory, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) return;

    if (editCategory) {
      onSave({
        ...editCategory,
        name: name.trim(),
      });
    } else {
      onSave({
        name: name.trim(),
      });
    }

    setName("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {editCategory ? "Edit Subject" : "Add New Subject"}
          </DialogTitle>
          <DialogDescription>
            {editCategory
              ? "Update the subject name."
              : "Create a new subject to organize your projects."}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Subject Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Science, Mathematics"
                required
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editCategory ? "Update" : "Add"} Subject
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
