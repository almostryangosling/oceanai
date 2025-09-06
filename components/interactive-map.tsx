"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Download,
  Ruler,
  Navigation,
  Thermometer,
  Droplets,
  Wind,
  Fish,
  TreePine,
  AlertTriangle,
  MapPin,
  Maximize2,
  Settings,
} from "lucide-react"

interface MapLayer {
  id: string
  name: string
  icon: React.ReactNode
  opacity: number
  enabled: boolean
  color: string
}

export default function InteractiveMap() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [selectedCoords, setSelectedCoords] = useState({ lat: 15.2993, lng: 74.124 })
  const [measurementMode, setMeasurementMode] = useState(false)
  const [layers, setLayers] = useState<MapLayer[]>([
    {
      id: "bathymetry",
      name: "Bathymetry",
      icon: <Layers className="h-4 w-4" />,
      opacity: 100,
      enabled: true,
      color: "bg-primary",
    },
    {
      id: "temperature",
      name: "Temperature",
      icon: <Thermometer className="h-4 w-4" />,
      opacity: 75,
      enabled: true,
      color: "bg-red-500",
    },
    {
      id: "salinity",
      name: "Salinity",
      icon: <Droplets className="h-4 w-4" />,
      opacity: 60,
      enabled: false,
      color: "bg-blue-500",
    },
    {
      id: "currents",
      name: "Ocean Currents",
      icon: <Wind className="h-4 w-4" />,
      opacity: 80,
      enabled: true,
      color: "bg-cyan-500",
    },
    {
      id: "biodiversity",
      name: "Species Distribution",
      icon: <Fish className="h-4 w-4" />,
      opacity: 70,
      enabled: true,
      color: "bg-secondary",
    },
    {
      id: "fisheries",
      name: "Fishing Zones",
      icon: <Fish className="h-4 w-4" />,
      opacity: 50,
      enabled: false,
      color: "bg-orange-500",
    },
    {
      id: "protected",
      name: "Protected Areas",
      icon: <TreePine className="h-4 w-4" />,
      opacity: 60,
      enabled: true,
      color: "bg-green-500",
    },
    {
      id: "pollution",
      name: "Pollution Levels",
      icon: <AlertTriangle className="h-4 w-4" />,
      opacity: 85,
      enabled: false,
      color: "bg-destructive",
    },
  ])

  const updateLayerOpacity = (layerId: string, opacity: number) => {
    setLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, opacity } : layer)))
  }

  const toggleLayer = (layerId: string) => {
    setLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, enabled: !layer.enabled } : layer)))
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => (prev + 1) % 24)
      }, 500)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  return (
    <div className="relative h-full">
      {/* Main Map Area */}
      <div className="relative h-96 bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/10 rounded-lg overflow-hidden">
        {/* Simulated 3D Bathymetric Map */}
        <div className="absolute inset-0">
          {/* Depth contours simulation */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/40 rounded-full blur-xl"></div>
            <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-primary/60 rounded-full blur-lg"></div>
            <div className="absolute bottom-1/3 left-1/2 w-40 h-40 bg-primary/30 rounded-full blur-2xl"></div>
          </div>

          {/* Temperature overlay */}
          {layers.find((l) => l.id === "temperature")?.enabled && (
            <div
              className="absolute inset-0"
              style={{ opacity: layers.find((l) => l.id === "temperature")?.opacity! / 100 }}
            >
              <div className="absolute top-1/3 left-1/3 w-28 h-28 bg-red-400/50 rounded-full blur-lg"></div>
              <div className="absolute bottom-1/4 right-1/4 w-36 h-36 bg-orange-400/40 rounded-full blur-xl"></div>
            </div>
          )}

          {/* Ocean currents animation */}
          {layers.find((l) => l.id === "currents")?.enabled && (
            <div
              className="absolute inset-0"
              style={{ opacity: layers.find((l) => l.id === "currents")?.opacity! / 100 }}
            >
              <div
                className={`absolute top-1/2 left-1/4 w-2 h-16 bg-cyan-400 rounded-full transform rotate-45 ${isPlaying ? "animate-pulse" : ""}`}
              ></div>
              <div
                className={`absolute top-1/3 right-1/3 w-2 h-12 bg-cyan-400 rounded-full transform -rotate-12 ${isPlaying ? "animate-pulse" : ""}`}
              ></div>
              <div
                className={`absolute bottom-1/3 left-1/2 w-2 h-20 bg-cyan-400 rounded-full transform rotate-12 ${isPlaying ? "animate-pulse" : ""}`}
              ></div>
            </div>
          )}

          {/* Species distribution points */}
          {layers.find((l) => l.id === "biodiversity")?.enabled && (
            <div
              className="absolute inset-0"
              style={{ opacity: layers.find((l) => l.id === "biodiversity")?.opacity! / 100 }}
            >
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-secondary rounded-full animate-ping"></div>
              <div
                className="absolute top-2/3 right-1/4 w-2 h-2 bg-secondary rounded-full animate-ping"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="absolute bottom-1/4 left-2/3 w-4 h-4 bg-secondary rounded-full animate-ping"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute top-1/2 right-1/2 w-2 h-2 bg-secondary rounded-full animate-ping"
                style={{ animationDelay: "1.5s" }}
              ></div>
            </div>
          )}

          {/* Protected areas */}
          {layers.find((l) => l.id === "protected")?.enabled && (
            <div
              className="absolute inset-0"
              style={{ opacity: layers.find((l) => l.id === "protected")?.opacity! / 100 }}
            >
              <div className="absolute top-1/3 right-1/3 w-20 h-20 border-2 border-green-400 rounded-lg"></div>
              <div className="absolute bottom-1/4 left-1/4 w-16 h-16 border-2 border-green-400 rounded-lg"></div>
            </div>
          )}
        </div>

        {/* Coordinate Display */}
        <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 text-sm">
          <div className="flex items-center gap-2 mb-1">
            <Navigation className="h-4 w-4 text-primary" />
            <span className="font-medium">Coordinates</span>
          </div>
          <div className="text-xs text-muted-foreground">
            <div>Lat: {selectedCoords.lat.toFixed(4)}°</div>
            <div>Lng: {selectedCoords.lng.toFixed(4)}°</div>
          </div>
        </div>

        {/* Depth Indicator */}
        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 text-sm">
          <div className="flex items-center gap-2 mb-1">
            <Layers className="h-4 w-4 text-primary" />
            <span className="font-medium">Depth</span>
          </div>
          <div className="text-xs text-muted-foreground">
            <div>-2,847m</div>
            <div className="text-accent">Abyssal Plain</div>
          </div>
        </div>

        {/* Time Display */}
        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 text-sm">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium">Time Series</span>
            <Badge variant="secondary" className="text-xs">
              {String(currentTime).padStart(2, "0")}:00 UTC
            </Badge>
          </div>
        </div>

        {/* Measurement Tool Indicator */}
        {measurementMode && (
          <div className="absolute bottom-4 right-4 bg-accent/90 backdrop-blur-sm rounded-lg p-3 text-sm text-accent-foreground">
            <div className="flex items-center gap-2">
              <Ruler className="h-4 w-4" />
              <span>Measurement Mode Active</span>
            </div>
          </div>
        )}
      </div>

      {/* Map Controls */}
      <div className="mt-4 space-y-4">
        <Tabs defaultValue="layers" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="layers">Layers</TabsTrigger>
            <TabsTrigger value="temporal">Temporal</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="layers" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Layer Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {layers.map((layer) => (
                  <div key={layer.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Switch checked={layer.enabled} onCheckedChange={() => toggleLayer(layer.id)} />
                        <div className={`w-3 h-3 rounded ${layer.color}`}></div>
                        {layer.icon}
                        <span className="text-sm font-medium">{layer.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{layer.opacity}%</span>
                    </div>
                    {layer.enabled && (
                      <Slider
                        value={[layer.opacity]}
                        onValueChange={(value) => updateLayerOpacity(layer.id, value[0])}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="temporal" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Time Series Animation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isPlaying ? "Pause" : "Play"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCurrentTime(0)
                      setIsPlaying(false)
                    }}
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Time: {String(currentTime).padStart(2, "0")}:00 UTC</span>
                    <span>24-hour cycle</span>
                  </div>
                  <Slider
                    value={[currentTime]}
                    onValueChange={(value) => setCurrentTime(value[0])}
                    max={23}
                    step={1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Measurement & Analysis Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant={measurementMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMeasurementMode(!measurementMode)}
                  className="w-full justify-start"
                >
                  <Ruler className="h-4 w-4 mr-2" />
                  Distance Measurement
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Area Calculation
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Navigation className="h-4 w-4 mr-2" />
                  GPS Integration
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Map Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="export" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Export Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  High-Resolution PNG
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Vector PDF
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  GeoTIFF Data
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Maximize2 className="h-4 w-4 mr-2" />
                  Full Screen View
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
