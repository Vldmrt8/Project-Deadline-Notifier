import { useState, useEffect } from "react";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectDialog } from "./components/ProjectDialog";
import { ProjectDetailDialog } from "./components/ProjectDetailDialog";
import { CategoryDialog } from "./components/CategoryDialog";
import { CategoryManager } from "./components/CategoryManager";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Alert, AlertDescription } from "./components/ui/alert";
import { Input } from "./components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";
import { Plus, Calendar, AlertCircle, CheckCircle, Search, Download, Upload, FolderOpen, Settings } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string;
  categoryId: string;
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: "science", name: "Science" },
  { id: "mathematics", name: "Mathematics" },
  { id: "english", name: "English" },
];

export default function App() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [currentCategory, setCurrentCategory] = useState<string>(DEFAULT_CATEGORIES[0].id);
  const [projects, setProjects] = useState<Project[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [categoryManagerOpen, setCategoryManagerOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Load data from localStorage
  useEffect(() => {
    const savedProjects = localStorage.getItem("projects");
    const savedCategories = localStorage.getItem("categories");
    const savedCurrentCategory = localStorage.getItem("currentCategory");

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
    if (savedCurrentCategory) {
      setCurrentCategory(savedCurrentCategory);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("currentCategory", currentCategory);
  }, [currentCategory]);

  const handleSaveProject = (projectData: Omit<Project, "id"> | Project) => {
    if ("id" in projectData) {
      // Update existing project
      setProjects((prev) =>
        prev.map((p) => (p.id === projectData.id ? projectData : p))
      );
      toast.success("Project updated successfully");
    } else {
      // Add new project to current category
      const newProject: Project = {
        ...projectData,
        id: Date.now().toString() + Math.random(),
        categoryId: currentCategory,
      };
      setProjects((prev) => [...prev, newProject]);
      toast.success("Project added successfully");
    }
    setEditingProject(null);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setDialogOpen(true);
  };

  const handleDeleteProject = (id: string) => {
    const project = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    toast.success(`"${project?.name}" deleted successfully`);
  };

  const handleAddNew = () => {
    setEditingProject(null);
    setDialogOpen(true);
  };

  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
    setDetailDialogOpen(true);
  };

  const handleSaveCategory = (categoryData: Omit<Category, "id"> | Category) => {
    if ("id" in categoryData) {
      // Update existing category
      setCategories((prev) =>
        prev.map((c) => (c.id === categoryData.id ? categoryData : c))
      );
      toast.success("Subject updated successfully");
    } else {
      // Add new category
      const newCategory: Category = {
        ...categoryData,
        id: Date.now().toString() + Math.random(),
      };
      setCategories((prev) => [...prev, newCategory]);
      setCurrentCategory(newCategory.id);
      toast.success("Subject added successfully");
    }
    setEditingCategory(null);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryManagerOpen(false);
    setCategoryDialogOpen(true);
  };

  const handleDeleteCategory = (id: string) => {
    if (categories.length === 1) {
      toast.error("Cannot delete the last subject");
      return;
    }

    const category = categories.find((c) => c.id === id);
    const projectsInCategory = projects.filter((p) => p.categoryId === id);
    
    // Delete category and its projects
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setProjects((prev) => prev.filter((p) => p.categoryId !== id));
    
    // Switch to first remaining category if current is deleted
    if (currentCategory === id) {
      const remaining = categories.filter((c) => c.id !== id);
      if (remaining.length > 0) {
        setCurrentCategory(remaining[0].id);
      }
    }
    
    toast.success(`"${category?.name}" and ${projectsInCategory.length} project(s) deleted`);
  };

  const handleAddCategory = () => {
    setEditingCategory(null);
    setCategoryDialogOpen(true);
  };

  // CSV Export for current category
  const handleExportCSV = () => {
    const categoryProjects = projects.filter((p) => p.categoryId === currentCategory);
    
    if (categoryProjects.length === 0) {
      toast.error("No projects to export in this subject");
      return;
    }

    const csvContent = [
      ["title", "deadline", "description"].join(","),
      ...categoryProjects.map((project) =>
        [
          `"${project.name.replace(/"/g, '""')}"`,
          project.deadline,
          `"${project.description.replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const currentCategoryName = categories.find((c) => c.id === currentCategory)?.name || "projects";
    link.setAttribute("href", url);
    link.setAttribute("download", `${currentCategoryName}_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success(`Exported ${categoryProjects.length} projects to CSV`);
  };

  // CSV Import for current category
  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split("\n").filter((line) => line.trim());
        
        // Skip header row
        const dataLines = lines.slice(1);
        
        const importedProjects: Project[] = dataLines.map((line) => {
          // Parse CSV line handling quoted values
          const matches = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g);
          if (!matches || matches.length < 2) {
            throw new Error("Invalid CSV format");
          }

          const [title, deadline, description = ""] = matches.map((value) =>
            value.replace(/^"|"$/g, "").replace(/""/g, '"').trim()
          );

          return {
            id: Date.now().toString() + Math.random(),
            name: title,
            deadline: deadline,
            description: description,
            categoryId: currentCategory,
          };
        });

        setProjects((prev) => [...prev, ...importedProjects]);
        toast.success(`Imported ${importedProjects.length} projects successfully`);
      } catch (error) {
        toast.error("Failed to import CSV. Please check the file format.");
      }
    };

    reader.readAsText(file);
    // Reset input
    event.target.value = "";
  };

  // Filter projects by current category and search query
  const categoryProjects = projects.filter((p) => p.categoryId === currentCategory);
  
  const filteredProjects = categoryProjects.filter((project) => {
    const query = searchQuery.toLowerCase();
    return (
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  });

  // Sort projects by deadline (soonest first)
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  // Calculate statistics for current category
  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const urgentProjects = categoryProjects.filter(
    (p) => calculateDaysRemaining(p.deadline) <= 3 && calculateDaysRemaining(p.deadline) >= 0
  );
  const overdueProjects = categoryProjects.filter(
    (p) => calculateDaysRemaining(p.deadline) < 0
  );

  // Get project counts per category for manager
  const projectCounts = categories.reduce((acc, category) => {
    acc[category.id] = projects.filter((p) => p.categoryId === category.id).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-muted/30">
      <Toaster />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="mb-2">Project Deadline Notifier</h1>
            <p className="text-muted-foreground">
              Track your project deadlines by subject
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" asChild>
              <label className="cursor-pointer">
                <Upload className="w-4 h-4 mr-2" />
                Import
                <input
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={handleImportCSV}
                />
              </label>
            </Button>
            <Button onClick={handleAddNew}>
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={currentCategory} onValueChange={setCurrentCategory}>
          <div className="flex items-center justify-between gap-4 mb-4">
            <TabsList className="flex-1 overflow-x-auto justify-start">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="gap-2">
                  <FolderOpen className="w-4 h-4" />
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => setCategoryManagerOpen(true)}>
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleAddCategory}>
                <Plus className="w-4 h-4 mr-2" />
                Add Subject
              </Button>
            </div>
          </div>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6 mt-0">
              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Projects</p>
                      <h2 className="mt-1">{categoryProjects.length}</h2>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-destructive/10 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Urgent (≤3 days)</p>
                      <h2 className="mt-1">{urgentProjects.length}</h2>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-destructive/10 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Overdue</p>
                      <h2 className="mt-1">{overdueProjects.length}</h2>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Search Bar */}
              {categoryProjects.length > 0 && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              )}

              {/* Projects List */}
              {categoryProjects.length === 0 ? (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    No projects in {category.name} yet. Click "Add Project" to create your first project.
                  </AlertDescription>
                </Alert>
              ) : sortedProjects.length === 0 ? (
                <Alert>
                  <Search className="h-4 w-4" />
                  <AlertDescription>
                    No projects found matching "{searchQuery}". Try a different search term.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2>Your Projects</h2>
                    {searchQuery && (
                      <p className="text-muted-foreground">
                        {sortedProjects.length} result{sortedProjects.length !== 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                  <div className="grid gap-4">
                    {sortedProjects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onEdit={handleEditProject}
                        onDelete={handleDeleteProject}
                        onView={handleViewProject}
                      />
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Add/Edit Project Dialog */}
        <ProjectDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onSave={handleSaveProject}
          editProject={editingProject}
        />

        {/* Project Detail Dialog */}
        <ProjectDetailDialog
          project={selectedProject}
          open={detailDialogOpen}
          onOpenChange={setDetailDialogOpen}
        />

        {/* Category Dialog */}
        <CategoryDialog
          open={categoryDialogOpen}
          onOpenChange={setCategoryDialogOpen}
          onSave={handleSaveCategory}
          editCategory={editingCategory}
        />

        {/* Category Manager Dialog */}
        <CategoryManager
          open={categoryManagerOpen}
          onOpenChange={setCategoryManagerOpen}
          categories={categories}
          projectCounts={projectCounts}
          onEdit={handleEditCategory}
          onDelete={handleDeleteCategory}
        />
      </div>
    </div>
  );
}
