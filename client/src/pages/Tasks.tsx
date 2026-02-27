import { useState } from "react";
import { Plus, MoreVertical, Calendar, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";

type Task = {
  id: number;
  title: string;
  project: string;
  priority: "high" | "medium" | "low";
  dueDate: string;
  assignee: {
    name: string;
    avatar: string;
  };
};

type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

export default function Tasks() {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: "todo",
      title: "To Do",
      tasks: [
        {
          id: 1,
          title: "Design new landing page layout",
          project: "Website Redesign",
          priority: "high",
          dueDate: "Mar 1",
          assignee: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          },
        },
        {
          id: 2,
          title: "Update API documentation",
          project: "API Integration",
          priority: "medium",
          dueDate: "Mar 3",
          assignee: {
            name: "Mike Johnson",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
          },
        },
        {
          id: 3,
          title: "Create social media graphics",
          project: "Marketing Campaign Q1",
          priority: "low",
          dueDate: "Mar 5",
          assignee: {
            name: "Emily Rodriguez",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          },
        },
      ],
    },
    {
      id: "in-progress",
      title: "In Progress",
      tasks: [
        {
          id: 4,
          title: "Implement user authentication",
          project: "Mobile App Development",
          priority: "high",
          dueDate: "Mar 2",
          assignee: {
            name: "David Kim",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          },
        },
        {
          id: 5,
          title: "Design system color updates",
          project: "Brand Identity Update",
          priority: "high",
          dueDate: "Feb 28",
          assignee: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          },
        },
        {
          id: 6,
          title: "Set up payment gateway",
          project: "Customer Portal",
          priority: "medium",
          dueDate: "Mar 4",
          assignee: {
            name: "Mike Johnson",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
          },
        },
      ],
    },
    {
      id: "review",
      title: "Review",
      tasks: [
        {
          id: 7,
          title: "Homepage responsive design",
          project: "Website Redesign",
          priority: "high",
          dueDate: "Feb 27",
          assignee: {
            name: "Emily Rodriguez",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          },
        },
        {
          id: 8,
          title: "Brand guidelines document",
          project: "Brand Identity Update",
          priority: "medium",
          dueDate: "Mar 1",
          assignee: {
            name: "David Kim",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          },
        },
      ],
    },
    {
      id: "done",
      title: "Done",
      tasks: [
        {
          id: 9,
          title: "User research interviews",
          project: "Mobile App Development",
          priority: "low",
          dueDate: "Feb 25",
          assignee: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
          },
        },
        {
          id: 10,
          title: "Competitor analysis report",
          project: "Marketing Campaign Q1",
          priority: "low",
          dueDate: "Feb 24",
          assignee: {
            name: "Mike Johnson",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
          },
        },
        {
          id: 11,
          title: "Database schema design",
          project: "Customer Portal",
          priority: "medium",
          dueDate: "Feb 23",
          assignee: {
            name: "David Kim",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          },
        },
      ],
    },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "";
    }
  };

  const getColumnColor = (columnId: string) => {
    switch (columnId) {
      case "todo":
        return "bg-gray-100";
      case "in-progress":
        return "bg-blue-100";
      case "review":
        return "bg-purple-100";
      case "done":
        return "bg-green-100";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Tasks</h1>
          <p className="text-gray-600">Manage your team's tasks with a kanban board</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <div key={column.id} className="flex flex-col">
            <div className={`${getColumnColor(column.id)} px-4 py-3 rounded-t-lg`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="secondary" className="bg-white">
                  {column.tasks.length}
                </Badge>
              </div>
            </div>
            <div className="bg-gray-50 rounded-b-lg p-4 space-y-3 min-h-[600px]">
              {column.tasks.map((task) => (
                <Card key={task.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="p-4">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-sm font-medium leading-tight pr-2">
                        {task.title}
                      </CardTitle>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1">
                            <MoreVertical className="w-3 h-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Move to...</DropdownMenuItem>
                          <DropdownMenuItem>Assign to...</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-3">
                    <div className="text-xs text-gray-600">{task.project}</div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {task.dueDate}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={task.assignee.avatar} />
                        <AvatarFallback>{task.assignee.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-600">{task.assignee.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button
                variant="ghost"
                className="w-full border-2 border-dashed border-gray-300 hover:border-gray-400 gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
