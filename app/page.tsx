"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import DataVisualizationSuite from "@/components/data-visualization-suite"
import SpeciesIdentificationModule from "@/components/species-identification-module"
import FieldDataCollection from "@/components/field-data-collection"
import UserManagementSystem from "@/components/user-management-system"
import DatasetIngestion from "@/components/dataset-ingestion"
import {
  Search,
  Menu,
  Bell,
  User,
  MapPin,
  Activity,
  Database,
  Fish,
  Waves,
  Microscope,
  BarChart3,
  Camera,
  Wifi,
  WifiOff,
  Settings,
  LogOut,
  Crown,
} from "lucide-react"

export default function OceanAIDashboard() {
  const [isOffline, setIsOffline] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Waves className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-playfair font-bold text-xl text-foreground">OceanAI</h1>
                <p className="text-xs text-muted-foreground">CMLRE • MoES</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Dashboard
            </Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
              Data Explorer
            </Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
              AI Analysis
            </Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
              Field Tools
            </Button>
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
              Reports
            </Button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search species, locations, datasets..." className="pl-10 w-64 bg-background" />
            </div>
            <div className="flex items-center gap-2">
              {isOffline ? (
                <WifiOff className="h-4 w-4 text-destructive" />
              ) : (
                <Wifi className="h-4 w-4 text-secondary" />
              )}
              <Badge variant={isOffline ? "destructive" : "secondary"} className="text-xs">
                {isOffline ? "Offline" : "Online"}
              </Badge>
            </div>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=24&width=24" alt="Dr. Priya Sharma" />
                    <AvatarFallback>PS</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium">Dr. Priya Sharma</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Microscope className="h-3 w-3" />
                      Scientist
                    </div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Dr. Priya Sharma" />
                      <AvatarFallback>PS</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">Dr. Priya Sharma</div>
                      <div className="text-xs text-muted-foreground">priya.sharma@cmlre.gov.in</div>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Crown className="h-4 w-4 mr-2" />
                  User Management
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside
          className={`${sidebarOpen ? "w-64" : "w-0"} transition-all duration-300 overflow-hidden bg-sidebar border-r border-sidebar-border`}
        >
          <div className="p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-sidebar-foreground mb-3">Quick Access</h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Activity className="h-4 w-4 mr-2" />
                  Recent Analyses
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Database className="h-4 w-4 mr-2" />
                  Bookmarked Data
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sidebar-foreground mb-3">Data Sources</h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Waves className="h-4 w-4 mr-2" />
                  Oceanographic
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Fish className="h-4 w-4 mr-2" />
                  Fisheries
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Microscope className="h-4 w-4 mr-2" />
                  Taxonomy
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Database className="h-4 w-4 mr-2" />
                  Molecular
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sidebar-foreground mb-3">Regions</h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Arabian Sea
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Bay of Bengal
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Indian Ocean
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sidebar-foreground mb-3">AI Tools</h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Species ID
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Microscope className="h-4 w-4 mr-2" />
                  eDNA Analysis
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Predictive Models
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Datasets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">2,847</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-secondary">+12%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">156</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-secondary">+8</span> new this week
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Species ID Accuracy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">94.2%</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-secondary">+2.1%</span> improvement
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/80">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Data Quality Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">8.7/10</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-accent">High quality</span> threshold
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Content */}
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Dataset Ingestion & Merging</CardTitle>
                <CardDescription>
                  Upload, select, and merge datasets for comprehensive marine research analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DatasetIngestion />
              </CardContent>
            </Card>
          </div>

          {/* Comprehensive Data Visualization Suite */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="font-playfair">Data Visualization Suite</CardTitle>
              <CardDescription>Comprehensive marine research analytics and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <DataVisualizationSuite />
            </CardContent>
          </Card>

          {/* User Management System */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="font-playfair">User Management & Collaboration</CardTitle>
              <CardDescription>Manage user profiles, permissions, and collaborative research projects</CardDescription>
            </CardHeader>
            <CardContent>
              <UserManagementSystem />
            </CardContent>
          </Card>

          {/* Field Data Collection Interface */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="font-playfair">Field Data Collection</CardTitle>
              <CardDescription>Mobile-optimized interface for field research and data collection</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldDataCollection />
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="font-playfair">AI-Powered Species Identification</CardTitle>
              <CardDescription>
                Advanced species identification with otolith morphometrics and image analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SpeciesIdentificationModule />
            </CardContent>
          </Card>

          {/* Additional Analysis Tools */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="font-playfair">Additional Analysis Tools</CardTitle>
              <CardDescription>eDNA analysis and predictive modeling tools</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="edna" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="edna">eDNA Analysis</TabsTrigger>
                  <TabsTrigger value="prediction">Predictive Models</TabsTrigger>
                </TabsList>

                <TabsContent value="edna" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Microscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Upload eDNA sequences for biodiversity analysis</p>
                    <Button className="bg-secondary hover:bg-secondary/90">Upload Sequences</Button>
                  </div>
                </TabsContent>

                <TabsContent value="prediction" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Run predictive models for ecosystem analysis</p>
                    <Button className="bg-secondary hover:bg-secondary/90">Launch Models</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
