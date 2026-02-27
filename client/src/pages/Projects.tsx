import { useMemo, useState } from "react";
import { Plus, MoreVertical, Calendar } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

type Project = {
  id: number;
  name: string;
  description: string;
  status: "active" | "review" | "planning";
  progress: number;
  dueDate: string;
  priority: "high" | "medium" | "low";
  team: string[];
  tasks: { total: number; completed: number };
};

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "active" | "review" | "planning">("all");

  // TEMP (static) - will replace with DB call later
  const projects: Project[] = [
    {
      id: 1,
      name: "Website Redesign",
      description: "Complete overhaul of company website with modern design",
      status: "active",
      progress: 75,
      dueDate: "Mar 15, 2026",
      priority: "high",
      team: [
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      ],
      tasks: { total: 24, completed: 18 },
    },
    {
      id: 2,
      name: "Mobile App Development",
      description: "iOS and Android native apps for customer engagement",
      status: "active",
      progress: 45,
      dueDate: "Apr 20, 2026",
      priority: "high",
      team: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      ],
      tasks: { total: 32, completed: 14 },
    },
    {
      id: 3,
      name: "Brand Identity Update",
      description: "Refresh brand colors, logo, and visual guidelines",
      status: "review",
      progress: 90,
      dueDate: "Mar 5, 2026",
      priority: "medium",
      team: [
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      ],
      tasks: { total: 15, completed: 13 },
    },
    {
      id: 4,
      name: "Customer Portal",
      description: "Self-service portal for customer account management",
      status: "active",
      progress: 30,
      dueDate: "May 10, 2026",
      priority: "medium",
      team: [
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      ],
      tasks: { total: 28, completed: 8 },
    },
    {
      id: 5,
      name: "Marketing Campaign Q1",
      description: "Digital marketing campaign for product launch",
      status: "planning",
      progress: 15,
      dueDate: "Mar 30, 2026",
      priority: "low",
      team: ["https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"],
      tasks: { total: 12, completed: 2 },
    },
    {
      id: 6,
      name: "API Integration",
      description: "Third-party API integrations for payment and analytics",
      status: "active",
      progress: 60,
      dueDate: "Mar 25, 2026",
      priority: "high",
      team: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      ],
      tasks: { total: 18, completed: 11 },
    },
  ];

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [filter, projects]);

  const getPriorityColor = (priority: Project["priority"]) => {
    switch (priority) {
      case "high":
        return "border-red-200 bg-red-50";
      case "medium":
        return "border-yellow-200 bg-yellow-50";
      case "low":
        return "border-green-200 bg-green-50";
      default:
        return "";
    }
  };

  const getStatusBadge = (status: Project["status"]) => {
    switch (status) {
      case "active":
        return <Badge>Active</Badge>;
      case "review":
        return <Badge variant="secondary">Review</Badge>;
      case "planning":
        return <Badge variant="outline">Planning</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Projects</h1>
          <p className="text-gray-600">Manage and track all your team projects</p>
        </div>

        <Button className="gap-2" type="button">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      {/* Filters */}
      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
        <TabsList>
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="review">Review</TabsTrigger>
          <TabsTrigger value="planning">Planning</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Card key={project.id} className={getPriorityColor(project.priority)}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <CardDescription className="mt-1">{project.description}</CardDescription>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" type="button">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Project</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{project.dueDate}</span>
                    </div>
                    {getStatusBadge(project.status)}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {project.team.map((avatar, idx) => (
                        <Avatar key={idx} className="w-8 h-8 border-2 border-white">
                          <AvatarImage src={avatar} />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>

                    <div className="text-sm text-gray-600">
                      {project.tasks.completed}/{project.tasks.total} tasks
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}