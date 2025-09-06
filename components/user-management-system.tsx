"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Users,
  Shield,
  Mail,
  Phone,
  MapPin,
  Calendar,
  UserPlus,
  Crown,
  Eye,
  Edit,
  CheckCircle,
  AlertCircle,
  FileText,
  Database,
  Microscope,
  BarChart3,
} from "lucide-react"

interface UserProfile {
  id: string
  name: string
  email: string
  role: "admin" | "scientist" | "researcher" | "policymaker"
  institution: string
  department: string
  phone?: string
  location?: string
  avatar?: string
  joinDate: Date
  lastActive: Date
  status: "active" | "inactive" | "pending"
  permissions: {
    oceanographic: boolean
    fisheries: boolean
    taxonomy: boolean
    molecular: boolean
    fieldData: boolean
    aiTools: boolean
    reports: boolean
    userManagement: boolean
  }
  projects: string[]
  expertise: string[]
}

interface ResearchProject {
  id: string
  title: string
  description: string
  lead: string
  collaborators: string[]
  institution: string
  startDate: Date
  endDate?: Date
  status: "active" | "completed" | "paused"
  dataAccess: string[]
  tags: string[]
}

export default function UserManagementSystem() {
  const [currentUser] = useState<UserProfile>({
    id: "1",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@cmlre.gov.in",
    role: "scientist",
    institution: "CMLRE",
    department: "Marine Biology",
    phone: "+91-832-2450450",
    location: "Kochi, Kerala",
    avatar: "/placeholder.svg?height=40&width=40",
    joinDate: new Date("2022-03-15"),
    lastActive: new Date(),
    status: "active",
    permissions: {
      oceanographic: true,
      fisheries: true,
      taxonomy: true,
      molecular: true,
      fieldData: true,
      aiTools: true,
      reports: true,
      userManagement: false,
    },
    projects: ["proj-1", "proj-2"],
    expertise: ["Marine Biodiversity", "Species Identification", "Ecosystem Modeling"],
  })

  const [users] = useState<UserProfile[]>([
    {
      id: "1",
      name: "Dr. Priya Sharma",
      email: "priya.sharma@cmlre.gov.in",
      role: "scientist",
      institution: "CMLRE",
      department: "Marine Biology",
      joinDate: new Date("2022-03-15"),
      lastActive: new Date(),
      status: "active",
      permissions: {
        oceanographic: true,
        fisheries: true,
        taxonomy: true,
        molecular: true,
        fieldData: true,
        aiTools: true,
        reports: true,
        userManagement: false,
      },
      projects: ["proj-1", "proj-2"],
      expertise: ["Marine Biodiversity", "Species Identification"],
    },
    {
      id: "2",
      name: "Prof. Rajesh Kumar",
      email: "rajesh.kumar@nio.org",
      role: "admin",
      institution: "NIO",
      department: "Oceanography",
      joinDate: new Date("2020-01-10"),
      lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: "active",
      permissions: {
        oceanographic: true,
        fisheries: true,
        taxonomy: true,
        molecular: true,
        fieldData: true,
        aiTools: true,
        reports: true,
        userManagement: true,
      },
      projects: ["proj-1", "proj-3"],
      expertise: ["Physical Oceanography", "Climate Change"],
    },
    {
      id: "3",
      name: "Dr. Meera Nair",
      email: "meera.nair@cmfri.gov.in",
      role: "researcher",
      institution: "CMFRI",
      department: "Fisheries Science",
      joinDate: new Date("2023-06-01"),
      lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000),
      status: "active",
      permissions: {
        oceanographic: false,
        fisheries: true,
        taxonomy: true,
        molecular: false,
        fieldData: true,
        aiTools: false,
        reports: true,
        userManagement: false,
      },
      projects: ["proj-2"],
      expertise: ["Fisheries Management", "Stock Assessment"],
    },
    {
      id: "4",
      name: "Shri Arun Patel",
      email: "arun.patel@moes.gov.in",
      role: "policymaker",
      institution: "MoES",
      department: "Policy & Planning",
      joinDate: new Date("2021-09-20"),
      lastActive: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      status: "active",
      permissions: {
        oceanographic: true,
        fisheries: true,
        taxonomy: false,
        molecular: false,
        fieldData: false,
        aiTools: false,
        reports: true,
        userManagement: false,
      },
      projects: ["proj-3"],
      expertise: ["Marine Policy", "Blue Economy"],
    },
  ])

  const [projects] = useState<ResearchProject[]>([
    {
      id: "proj-1",
      title: "Arabian Sea Biodiversity Assessment",
      description:
        "Comprehensive study of marine biodiversity in the Arabian Sea using AI-powered species identification",
      lead: "Dr. Priya Sharma",
      collaborators: ["Prof. Rajesh Kumar", "Dr. Anil Menon"],
      institution: "CMLRE",
      startDate: new Date("2023-01-15"),
      status: "active",
      dataAccess: ["oceanographic", "taxonomy", "molecular"],
      tags: ["biodiversity", "AI", "arabian-sea"],
    },
    {
      id: "proj-2",
      title: "Fisheries Stock Assessment - Bay of Bengal",
      description: "Multi-institutional study on fish stock assessment using integrated data analytics",
      lead: "Dr. Meera Nair",
      collaborators: ["Dr. Priya Sharma", "Dr. Suresh Babu"],
      institution: "CMFRI",
      startDate: new Date("2023-03-01"),
      endDate: new Date("2024-02-28"),
      status: "active",
      dataAccess: ["fisheries", "taxonomy"],
      tags: ["fisheries", "stock-assessment", "bay-of-bengal"],
    },
    {
      id: "proj-3",
      title: "Climate Impact on Marine Ecosystems",
      description: "Policy-oriented research on climate change impacts on Indian marine ecosystems",
      lead: "Prof. Rajesh Kumar",
      collaborators: ["Shri Arun Patel", "Dr. Kavitha Reddy"],
      institution: "NIO",
      startDate: new Date("2022-08-01"),
      status: "active",
      dataAccess: ["oceanographic", "fisheries"],
      tags: ["climate-change", "policy", "ecosystem"],
    },
  ])

  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [editingProfile, setEditingProfile] = useState(false)

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-destructive"
      case "scientist":
        return "bg-secondary"
      case "researcher":
        return "bg-chart-1"
      case "policymaker":
        return "bg-accent"
      default:
        return "bg-muted"
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-3 w-3" />
      case "scientist":
        return <Microscope className="h-3 w-3" />
      case "researcher":
        return <Database className="h-3 w-3" />
      case "policymaker":
        return <BarChart3 className="h-3 w-3" />
      default:
        return <User className="h-3 w-3" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-secondary"
      case "inactive":
        return "text-muted-foreground"
      case "pending":
        return "text-accent"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">My Profile</TabsTrigger>
          <TabsTrigger value="users">User Directory</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
                    <AvatarFallback>
                      {currentUser.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {currentUser.name}
                      <Badge className={`${getRoleColor(currentUser.role)} text-white`}>
                        {getRoleIcon(currentUser.role)}
                        {currentUser.role}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      {currentUser.institution} • {currentUser.department}
                    </CardDescription>
                  </div>
                </div>
                <Button variant="outline" onClick={() => setEditingProfile(!editingProfile)}>
                  <Edit className="h-4 w-4 mr-2" />
                  {editingProfile ? "Cancel" : "Edit Profile"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {editingProfile ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={currentUser.name} />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={currentUser.email} />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" defaultValue={currentUser.phone} />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" defaultValue={currentUser.location} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="expertise">Areas of Expertise</Label>
                    <Textarea
                      id="expertise"
                      placeholder="Enter your research areas and expertise..."
                      defaultValue={currentUser.expertise.join(", ")}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button className="bg-secondary hover:bg-secondary/90">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setEditingProfile(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{currentUser.email}</span>
                      </div>
                      {currentUser.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{currentUser.phone}</span>
                        </div>
                      )}
                      {currentUser.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{currentUser.location}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Joined {currentUser.joinDate.toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Areas of Expertise</h4>
                        <div className="flex flex-wrap gap-2">
                          {currentUser.expertise.map((area, index) => (
                            <Badge key={index} variant="outline">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Active Projects</h4>
                        <div className="space-y-2">
                          {projects
                            .filter((p) => currentUser.projects.includes(p.id))
                            .map((project) => (
                              <div key={project.id} className="text-sm">
                                <span className="font-medium text-secondary">{project.title}</span>
                                <p className="text-muted-foreground text-xs">{project.institution}</p>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Data Access Permissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-chart-2" />
                Data Access Permissions
              </CardTitle>
              <CardDescription>Your current access levels to different data sources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(currentUser.permissions).map(([key, hasAccess]) => (
                  <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      {hasAccess ? (
                        <CheckCircle className="h-4 w-4 text-secondary" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className="text-sm capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-chart-1" />
                    User Directory ({users.length})
                  </CardTitle>
                  <CardDescription>Manage users and their access permissions</CardDescription>
                </div>
                {currentUser.permissions.userManagement && (
                  <Button className="bg-secondary hover:bg-secondary/90">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{user.name}</span>
                          <Badge className={`${getRoleColor(user.role)} text-white text-xs`}>
                            {getRoleIcon(user.role)}
                            {user.role}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {user.institution} • {user.department}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last active: {user.lastActive.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${getStatusColor(user.status) === "text-secondary" ? "bg-secondary" : getStatusColor(user.status) === "text-accent" ? "bg-accent" : "bg-muted-foreground"}`}
                      ></div>
                      <span className={`text-xs ${getStatusColor(user.status)}`}>{user.status}</span>
                      <Button variant="outline" size="sm" onClick={() => setSelectedUser(user.id)}>
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      {currentUser.permissions.userManagement && (
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" />
                    Research Projects ({projects.length})
                  </CardTitle>
                  <CardDescription>Collaborative research projects and data sharing</CardDescription>
                </div>
                <Button className="bg-secondary hover:bg-secondary/90">
                  <UserPlus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.map((project) => (
                  <Card key={project.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-secondary">{project.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      </div>
                      <Badge variant={project.status === "active" ? "default" : "outline"} className="bg-secondary">
                        {project.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Lead Researcher:</span> {project.lead}
                      </div>
                      <div>
                        <span className="font-medium">Institution:</span> {project.institution}
                      </div>
                      <div>
                        <span className="font-medium">Start Date:</span> {project.startDate.toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Collaborators:</span> {project.collaborators.length}
                      </div>
                    </div>

                    <Separator className="my-3" />

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {project.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                        {currentUser.projects.includes(project.id) && (
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3 mr-1" />
                            Manage
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-chart-2" />
                Access Control & Permissions
              </CardTitle>
              <CardDescription>Manage data access and user permissions across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              {currentUser.permissions.userManagement ? (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-4">Role-Based Access Control</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {["admin", "scientist", "researcher", "policymaker"].map((role) => (
                        <Card key={role} className="p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={`${getRoleColor(role)} text-white`}>
                              {getRoleIcon(role)}
                              {role}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              ({users.filter((u) => u.role === role).length} users)
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {role === "admin" && "Full system access, user management, all data sources"}
                            {role === "scientist" && "Research tools, data analysis, AI features, field collection"}
                            {role === "researcher" && "Limited data access, field collection, basic analysis"}
                            {role === "policymaker" && "Reports, aggregated data, policy-relevant insights"}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-4">Data Source Access Matrix</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Data Source</th>
                            <th className="text-center p-2">Admin</th>
                            <th className="text-center p-2">Scientist</th>
                            <th className="text-center p-2">Researcher</th>
                            <th className="text-center p-2">Policymaker</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            "Oceanographic",
                            "Fisheries",
                            "Taxonomy",
                            "Molecular",
                            "Field Data",
                            "AI Tools",
                            "Reports",
                          ].map((source) => (
                            <tr key={source} className="border-b">
                              <td className="p-2 font-medium">{source}</td>
                              <td className="text-center p-2">
                                <CheckCircle className="h-4 w-4 text-secondary mx-auto" />
                              </td>
                              <td className="text-center p-2">
                                <CheckCircle className="h-4 w-4 text-secondary mx-auto" />
                              </td>
                              <td className="text-center p-2">
                                {["Fisheries", "Taxonomy", "Field Data", "Reports"].includes(source) ? (
                                  <CheckCircle className="h-4 w-4 text-secondary mx-auto" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-muted-foreground mx-auto" />
                                )}
                              </td>
                              <td className="text-center p-2">
                                {["Reports"].includes(source) ? (
                                  <CheckCircle className="h-4 w-4 text-secondary mx-auto" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-muted-foreground mx-auto" />
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>You don't have permission to manage user access controls.</p>
                  <p className="text-sm mt-2">Contact your system administrator for access.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
