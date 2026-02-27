

import { Plus, Mail, Phone, MoreVertical, Search } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Input } from "../components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Product Designer",
      department: "Design",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      email: "sarah.chen@company.com",
      phone: "+1 (555) 123-4567",
      status: "active",
      projects: 5,
      tasks: 12,
    },
    {
      id: 2,
      name: "Mike Johnson",
      role: "Senior Developer",
      department: "Engineering",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      email: "mike.johnson@company.com",
      phone: "+1 (555) 234-5678",
      status: "active",
      projects: 4,
      tasks: 8,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Manager",
      department: "Marketing",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      email: "emily.rodriguez@company.com",
      phone: "+1 (555) 345-6789",
      status: "active",
      projects: 3,
      tasks: 15,
    },
    {
      id: 4,
      name: "David Kim",
      role: "Full Stack Developer",
      department: "Engineering",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      email: "david.kim@company.com",
      phone: "+1 (555) 456-7890",
      status: "active",
      projects: 6,
      tasks: 10,
    },
    {
      id: 5,
      name: "Alex Thompson",
      role: "UX Researcher",
      department: "Design",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      email: "alex.thompson@company.com",
      phone: "+1 (555) 567-8901",
      status: "active",
      projects: 2,
      tasks: 7,
    },
    {
      id: 6,
      name: "Jessica Lee",
      role: "Project Manager",
      department: "Operations",
      avatar:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
      email: "jessica.lee@company.com",
      phone: "+1 (555) 678-9012",
      status: "active",
      projects: 8,
      tasks: 20,
    },
    {
      id: 7,
      name: "Ryan Martinez",
      role: "Backend Developer",
      department: "Engineering",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      email: "ryan.martinez@company.com",
      phone: "+1 (555) 789-0123",
      status: "away",
      projects: 3,
      tasks: 6,
    },
    {
      id: 8,
      name: "Sophie Williams",
      role: "Content Strategist",
      department: "Marketing",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      email: "sophie.williams@company.com",
      phone: "+1 (555) 890-1234",
      status: "active",
      projects: 4,
      tasks: 11,
    },
  ];

  const departments = ["All", "Design", "Engineering", "Marketing", "Operations"];

  const getDepartmentColor = (department: string) => {
    switch (department) {
      case "Design":
        return "bg-purple-100 text-purple-800";
      case "Engineering":
        return "bg-blue-100 text-blue-800";
      case "Marketing":
        return "bg-green-100 text-green-800";
      case "Operations":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Team</h1>
          <p className="text-gray-600">Manage your team members and their roles</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Member
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input type="search" placeholder="Search team members..." className="pl-10" />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="All">
        <TabsList>
          {departments.map((dept) => (
            <TabsTrigger key={dept} value={dept}>
              {dept}
            </TabsTrigger>
          ))}
        </TabsList>

        {departments.map((dept) => (
          <TabsContent key={dept} value={dept} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {teamMembers
                .filter((member) => dept === "All" || member.department === dept)
                .map((member) => (
                  <Card key={member.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="relative">
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name[0]}</AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                              member.status === "active"
                                ? "bg-green-500"
                                : "bg-yellow-500"
                            }`}
                          />
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Profile</DropdownMenuItem>
                            <DropdownMenuItem>Send Message</DropdownMenuItem>
                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              Remove from Team
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg">{member.name}</h3>
                          <p className="text-sm text-gray-600">{member.role}</p>
                        </div>

                        <Badge className={getDepartmentColor(member.department)}>
                          {member.department}
                        </Badge>

                        <div className="space-y-2 pt-2">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4" />
                            <span className="truncate">{member.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{member.phone}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                          <div className="text-center">
                            <p className="text-lg font-semibold">{member.projects}</p>
                            <p className="text-xs text-gray-500">Projects</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-semibold">{member.tasks}</p>
                            <p className="text-xs text-gray-500">Tasks</p>
                          </div>
                        </div>

                        <Button variant="outline" className="w-full">
                          View Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}