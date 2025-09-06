"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Fish,
  Waves,
  Thermometer,
  Droplets,
  AlertTriangle,
  Activity,
  BarChart3,
} from "lucide-react"

// Sample data for oceanographic trends
const oceanographicData = [
  { month: "Jan", temperature: 26.2, salinity: 35.1, oxygen: 6.8, ph: 8.1 },
  { month: "Feb", temperature: 26.8, salinity: 35.3, oxygen: 6.5, ph: 8.0 },
  { month: "Mar", temperature: 27.5, salinity: 35.2, oxygen: 6.2, ph: 7.9 },
  { month: "Apr", temperature: 28.1, salinity: 35.0, oxygen: 5.9, ph: 7.8 },
  { month: "May", temperature: 28.9, salinity: 34.8, oxygen: 5.6, ph: 7.7 },
  { month: "Jun", temperature: 29.2, salinity: 34.6, oxygen: 5.4, ph: 7.6 },
  { month: "Jul", temperature: 28.7, salinity: 34.9, oxygen: 5.8, ph: 7.8 },
  { month: "Aug", temperature: 28.3, salinity: 35.1, oxygen: 6.1, ph: 7.9 },
  { month: "Sep", temperature: 27.8, salinity: 35.2, oxygen: 6.4, ph: 8.0 },
  { month: "Oct", temperature: 27.2, salinity: 35.4, oxygen: 6.7, ph: 8.1 },
  { month: "Nov", temperature: 26.8, salinity: 35.3, oxygen: 6.9, ph: 8.2 },
  { month: "Dec", temperature: 26.4, salinity: 35.2, oxygen: 7.1, ph: 8.1 },
]

// Sample data for species abundance
const speciesAbundanceData = [
  { species: "Tuna", count: 1247, trend: "up", percentage: 23 },
  { species: "Sardines", count: 2156, trend: "up", percentage: 18 },
  { species: "Mackerel", count: 987, trend: "down", percentage: 15 },
  { species: "Anchovies", count: 1543, trend: "up", percentage: 12 },
  { species: "Pomfret", count: 654, trend: "down", percentage: 8 },
  { species: "Others", count: 1876, trend: "stable", percentage: 24 },
]

// Sample data for biodiversity indices
const biodiversityData = [
  { region: "Arabian Sea", shannon: 3.2, simpson: 0.85, species: 156 },
  { region: "Bay of Bengal", shannon: 2.8, simpson: 0.78, species: 142 },
  { region: "Lakshadweep", shannon: 3.8, simpson: 0.92, species: 189 },
  { region: "Andaman Sea", shannon: 3.5, simpson: 0.88, species: 167 },
  { region: "Gulf of Mannar", shannon: 3.1, simpson: 0.82, species: 134 },
]

// Sample data for fisheries intelligence
const fisheriesData = [
  { month: "Jan", catch: 12500, effort: 850, value: 2.8 },
  { month: "Feb", catch: 13200, effort: 920, value: 3.1 },
  { month: "Mar", catch: 14800, effort: 1050, value: 3.6 },
  { month: "Apr", catch: 16200, effort: 1180, value: 4.2 },
  { month: "May", catch: 15600, effort: 1120, value: 3.9 },
  { month: "Jun", catch: 14200, effort: 980, value: 3.4 },
  { month: "Jul", catch: 13800, effort: 940, value: 3.2 },
  { month: "Aug", catch: 15200, effort: 1080, value: 3.8 },
  { month: "Sep", catch: 16800, effort: 1220, value: 4.5 },
  { month: "Oct", catch: 17500, effort: 1280, value: 4.8 },
  { month: "Nov", catch: 16200, effort: 1150, value: 4.1 },
  { month: "Dec", catch: 14800, effort: 1020, value: 3.5 },
]

// Sample data for ecosystem health
const ecosystemHealthData = [
  { indicator: "Water Quality", value: 85, status: "good" },
  { indicator: "Coral Health", value: 72, status: "moderate" },
  { indicator: "Fish Stocks", value: 68, status: "moderate" },
  { indicator: "Pollution Level", value: 25, status: "good" },
  { indicator: "Biodiversity", value: 78, status: "good" },
  { indicator: "Climate Impact", value: 45, status: "poor" },
]

const COLORS = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  accent: "hsl(var(--accent))",
  chart1: "hsl(var(--chart-1))",
  chart2: "hsl(var(--chart-2))",
  chart3: "hsl(var(--chart-3))",
  chart4: "hsl(var(--chart-4))",
  chart5: "hsl(var(--chart-5))",
}

export default function DataVisualizationSuite() {
  const [selectedRegion, setSelectedRegion] = useState("arabian-sea")
  const [selectedTimeframe, setSelectedTimeframe] = useState("12-months")

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <Select value={selectedRegion} onValueChange={setSelectedRegion}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="arabian-sea">Arabian Sea</SelectItem>
            <SelectItem value="bay-of-bengal">Bay of Bengal</SelectItem>
            <SelectItem value="indian-ocean">Indian Ocean</SelectItem>
            <SelectItem value="lakshadweep">Lakshadweep</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3-months">Last 3 Months</SelectItem>
            <SelectItem value="6-months">Last 6 Months</SelectItem>
            <SelectItem value="12-months">Last 12 Months</SelectItem>
            <SelectItem value="2-years">Last 2 Years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="oceanographic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="oceanographic">Oceanographic</TabsTrigger>
          <TabsTrigger value="biodiversity">Biodiversity</TabsTrigger>
          <TabsTrigger value="fisheries">Fisheries</TabsTrigger>
          <TabsTrigger value="ecosystem">Ecosystem Health</TabsTrigger>
        </TabsList>

        <TabsContent value="oceanographic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Temperature & Salinity Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5 text-chart-3" />
                  Temperature & Salinity Trends
                </CardTitle>
                <CardDescription>Multi-parameter oceanographic data over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={oceanographicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="temp" orientation="left" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="sal" orientation="right" stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line
                      yAxisId="temp"
                      type="monotone"
                      dataKey="temperature"
                      stroke={COLORS.chart3}
                      strokeWidth={2}
                      name="Temperature (°C)"
                    />
                    <Line
                      yAxisId="sal"
                      type="monotone"
                      dataKey="salinity"
                      stroke={COLORS.chart1}
                      strokeWidth={2}
                      name="Salinity (PSU)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Oxygen & pH Levels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-chart-1" />
                  Oxygen & pH Levels
                </CardTitle>
                <CardDescription>Water quality indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={oceanographicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="oxygen" orientation="left" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="ph" orientation="right" stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Area
                      yAxisId="oxygen"
                      type="monotone"
                      dataKey="oxygen"
                      stroke={COLORS.chart1}
                      fill={COLORS.chart1}
                      fillOpacity={0.3}
                      name="Oxygen (mg/L)"
                    />
                    <Area
                      yAxisId="ph"
                      type="monotone"
                      dataKey="ph"
                      stroke={COLORS.chart2}
                      fill={COLORS.chart2}
                      fillOpacity={0.3}
                      name="pH Level"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="biodiversity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Species Abundance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Fish className="h-5 w-5 text-chart-1" />
                  Species Abundance
                </CardTitle>
                <CardDescription>Distribution of marine species observations</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={speciesAbundanceData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill={COLORS.chart1}
                      dataKey="percentage"
                      label={({ species, percentage }) => `${species}: ${percentage}%`}
                    >
                      {speciesAbundanceData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={Object.values(COLORS)[index % Object.values(COLORS).length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {speciesAbundanceData.map((species, index) => (
                    <div key={species.species} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: Object.values(COLORS)[index % Object.values(COLORS).length] }}
                        />
                        <span>{species.species}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{species.count}</span>
                        {species.trend === "up" && <TrendingUp className="h-4 w-4 text-secondary" />}
                        {species.trend === "down" && <TrendingDown className="h-4 w-4 text-destructive" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Biodiversity Indices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-chart-2" />
                  Biodiversity Indices
                </CardTitle>
                <CardDescription>Shannon and Simpson diversity indices by region</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={biodiversityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="region" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="shannon" fill={COLORS.chart1} name="Shannon Index" />
                    <Bar dataKey="simpson" fill={COLORS.chart2} name="Simpson Index" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fisheries" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Catch & Effort Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Fish className="h-5 w-5 text-chart-1" />
                  Catch & Effort Analysis
                </CardTitle>
                <CardDescription>Fishing catch data and effort metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={fisheriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="catch" orientation="left" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="effort" orientation="right" stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line
                      yAxisId="catch"
                      type="monotone"
                      dataKey="catch"
                      stroke={COLORS.chart1}
                      strokeWidth={2}
                      name="Catch (tons)"
                    />
                    <Line
                      yAxisId="effort"
                      type="monotone"
                      dataKey="effort"
                      stroke={COLORS.chart3}
                      strokeWidth={2}
                      name="Effort (vessel-days)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Economic Value */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-chart-3" />
                  Economic Value Trends
                </CardTitle>
                <CardDescription>Market value of fisheries catch</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={fisheriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={COLORS.chart3}
                      fill={COLORS.chart3}
                      fillOpacity={0.3}
                      name="Value (₹ Crores)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ecosystem" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ecosystem Health Radar */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Waves className="h-5 w-5 text-chart-1" />
                  Ecosystem Health Overview
                </CardTitle>
                <CardDescription>Multi-dimensional ecosystem health assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={ecosystemHealthData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="indicator" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                    />
                    <Radar
                      name="Health Score"
                      dataKey="value"
                      stroke={COLORS.chart1}
                      fill={COLORS.chart1}
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Health Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-accent" />
                  Health Indicators
                </CardTitle>
                <CardDescription>Detailed ecosystem health metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {ecosystemHealthData.map((indicator) => (
                  <div key={indicator.indicator} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{indicator.indicator}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{indicator.value}%</span>
                        <Badge
                          variant={
                            indicator.status === "good"
                              ? "secondary"
                              : indicator.status === "moderate"
                                ? "outline"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {indicator.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          indicator.status === "good"
                            ? "bg-secondary"
                            : indicator.status === "moderate"
                              ? "bg-accent"
                              : "bg-destructive"
                        }`}
                        style={{ width: `${indicator.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
