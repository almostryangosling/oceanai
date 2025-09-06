"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  MapPin,
  Camera,
  Thermometer,
  Activity,
  Wifi,
  WifiOff,
  Upload,
  QrCode,
  Clock,
  CheckCircle,
  AlertCircle,
  Navigation,
  FileText,
  Database,
} from "lucide-react"

interface FieldSample {
  id: string
  timestamp: Date
  location: {
    latitude: number
    longitude: number
    accuracy: number
    depth?: number
  }
  species?: {
    name: string
    scientificName: string
    confidence: number
    photos: string[]
  }
  environmental: {
    temperature?: number
    ph?: number
    salinity?: number
    oxygen?: number
    turbidity?: number
  }
  notes: string
  collector: string
  status: "draft" | "completed" | "synced" | "failed"
  syncAttempts: number
}

interface SyncQueueItem {
  id: string
  type: "sample" | "photo" | "measurement"
  data: any
  timestamp: Date
  retries: number
  status: "pending" | "syncing" | "failed" | "completed"
}

export default function FieldDataCollection() {
  const [isOnline, setIsOnline] = useState(true)
  const [currentLocation, setCurrentLocation] = useState<GeolocationPosition | null>(null)
  const [locationAccuracy, setLocationAccuracy] = useState<number>(0)
  const [samples, setSamples] = useState<FieldSample[]>([])
  const [currentSample, setCurrentSample] = useState<Partial<FieldSample>>({
    environmental: {},
    notes: "",
    collector: "Field Researcher",
  })
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>([])
  const [isCollecting, setIsCollecting] = useState(false)
  const [cameraActive, setCameraActive] = useState(false)
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([])
  const cameraRef = useRef<HTMLInputElement>(null)

  // Simulate GPS location updates
  useEffect(() => {
    const updateLocation = () => {
      // Simulate GPS coordinates for Arabian Sea
      const lat = 15.2993 + (Math.random() - 0.5) * 0.01
      const lng = 74.124 + (Math.random() - 0.5) * 0.01
      const accuracy = Math.random() * 10 + 2

      setCurrentLocation({
        coords: {
          latitude: lat,
          longitude: lng,
          accuracy: accuracy,
          altitude: null,
          altitudeAccuracy: null,
          heading: null,
          speed: null,
        },
        timestamp: Date.now(),
      } as GeolocationPosition)
      setLocationAccuracy(accuracy)
    }

    updateLocation()
    const interval = setInterval(updateLocation, 5000)
    return () => clearInterval(interval)
  }, [])

  // Simulate network status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const startNewSample = () => {
    if (!currentLocation) return

    const newSample: Partial<FieldSample> = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      location: {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        accuracy: currentLocation.coords.accuracy,
        depth: Math.random() * 50 + 10, // Simulate depth
      },
      environmental: {},
      notes: "",
      collector: "Field Researcher",
      status: "draft",
    }

    setCurrentSample(newSample)
    setIsCollecting(true)
    setCapturedPhotos([])
  }

  const saveSample = () => {
    if (!currentSample.id) return

    const completedSample: FieldSample = {
      ...currentSample,
      species: currentSample.species || undefined,
      status: "completed",
      syncAttempts: 0,
    } as FieldSample

    setSamples((prev) => [...prev, completedSample])

    // Add to sync queue if online
    if (isOnline) {
      syncSample(completedSample)
    } else {
      setSyncQueue((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substr(2, 9),
          type: "sample",
          data: completedSample,
          timestamp: new Date(),
          retries: 0,
          status: "pending",
        },
      ])
    }

    setCurrentSample({ environmental: {}, notes: "", collector: "Field Researcher" })
    setIsCollecting(false)
    setCapturedPhotos([])
  }

  const syncSample = async (sample: FieldSample) => {
    // Simulate API sync
    setTimeout(() => {
      setSamples((prev) => prev.map((s) => (s.id === sample.id ? { ...s, status: "synced" } : s)))
    }, 2000)
  }

  const capturePhoto = () => {
    cameraRef.current?.click()
  }

  const handlePhotoCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const photoUrl = e.target?.result as string
        setCapturedPhotos((prev) => [...prev, photoUrl])

        // Simulate AI species identification
        setTimeout(() => {
          setCurrentSample((prev) => ({
            ...prev,
            species: {
              name: "Indian Mackerel",
              scientificName: "Rastrelliger kanagurta",
              confidence: Math.random() * 20 + 80,
              photos: [...capturedPhotos, photoUrl],
            },
          }))
        }, 1500)
      }
      reader.readAsDataURL(file)
    })
  }

  const updateEnvironmentalData = (field: string, value: number) => {
    setCurrentSample((prev) => ({
      ...prev,
      environmental: {
        ...prev.environmental,
        [field]: value,
      },
    }))
  }

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-5 w-5 text-secondary" />
                Field Data Collection
              </CardTitle>
              <CardDescription>Mobile-optimized data collection for marine field research</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-secondary" />
              ) : (
                <WifiOff className="h-4 w-4 text-destructive" />
              )}
              <Badge variant={isOnline ? "secondary" : "destructive"} className="text-xs">
                {isOnline ? "Online" : "Offline"}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <div className="text-sm">
                <div className="font-medium">Current Location</div>
                {currentLocation ? (
                  <div className="text-muted-foreground">
                    {currentLocation.coords.latitude.toFixed(6)}, {currentLocation.coords.longitude.toFixed(6)}
                  </div>
                ) : (
                  <div className="text-muted-foreground">Acquiring GPS...</div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-accent" />
              <div className="text-sm">
                <div className="font-medium">GPS Accuracy</div>
                <div className="text-muted-foreground">±{locationAccuracy.toFixed(1)}m</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-chart-1" />
              <div className="text-sm">
                <div className="font-medium">Samples Today</div>
                <div className="text-muted-foreground">{samples.length} collected</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="collect" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="collect">Collect</TabsTrigger>
          <TabsTrigger value="samples">Samples</TabsTrigger>
          <TabsTrigger value="sync">Sync Queue</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="collect" className="space-y-6">
          {!isCollecting ? (
            <Card>
              <CardHeader>
                <CardTitle>Start New Sample Collection</CardTitle>
                <CardDescription>Begin collecting data for a new marine sample</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={startNewSample}
                  disabled={!currentLocation}
                  className="w-full bg-secondary hover:bg-secondary/90"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Start Collection at Current Location
                </Button>
                {!currentLocation && (
                  <p className="text-sm text-muted-foreground mt-2 text-center">Waiting for GPS location...</p>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Location Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sample Location</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label>Latitude</Label>
                      <div className="font-mono text-primary">{currentSample.location?.latitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <Label>Longitude</Label>
                      <div className="font-mono text-primary">{currentSample.location?.longitude.toFixed(6)}</div>
                    </div>
                    <div>
                      <Label>Accuracy</Label>
                      <div className="text-muted-foreground">±{currentSample.location?.accuracy.toFixed(1)}m</div>
                    </div>
                    <div>
                      <Label>Depth</Label>
                      <div className="text-muted-foreground">{currentSample.location?.depth?.toFixed(1)}m</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Photo Capture */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-accent" />
                    Species Photography
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Button onClick={capturePhoto} variant="outline" className="flex-1 bg-transparent">
                      <Camera className="h-4 w-4 mr-2" />
                      Capture Photo
                    </Button>
                    <Button variant="outline">
                      <QrCode className="h-4 w-4 mr-2" />
                      Scan Barcode
                    </Button>
                  </div>

                  <input
                    ref={cameraRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    multiple
                    className="hidden"
                    onChange={handlePhotoCapture}
                  />

                  {capturedPhotos.length > 0 && (
                    <div className="grid grid-cols-2 gap-2">
                      {capturedPhotos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo || "/placeholder.svg"}
                          alt={`Captured specimen ${index + 1}`}
                          className="w-full h-24 object-cover rounded border"
                        />
                      ))}
                    </div>
                  )}

                  {currentSample.species && (
                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-secondary">{currentSample.species.name}</h4>
                        <Badge variant="secondary">{currentSample.species.confidence.toFixed(1)}%</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground italic">{currentSample.species.scientificName}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Environmental Parameters */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5 text-chart-3" />
                    Environmental Parameters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="temperature">Temperature (°C)</Label>
                      <Input
                        id="temperature"
                        type="number"
                        step="0.1"
                        placeholder="28.5"
                        value={currentSample.environmental?.temperature || ""}
                        onChange={(e) => updateEnvironmentalData("temperature", Number.parseFloat(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ph">pH Level</Label>
                      <Input
                        id="ph"
                        type="number"
                        step="0.1"
                        placeholder="8.1"
                        value={currentSample.environmental?.ph || ""}
                        onChange={(e) => updateEnvironmentalData("ph", Number.parseFloat(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="salinity">Salinity (PSU)</Label>
                      <Input
                        id="salinity"
                        type="number"
                        step="0.1"
                        placeholder="35.0"
                        value={currentSample.environmental?.salinity || ""}
                        onChange={(e) => updateEnvironmentalData("salinity", Number.parseFloat(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="oxygen">Oxygen (mg/L)</Label>
                      <Input
                        id="oxygen"
                        type="number"
                        step="0.1"
                        placeholder="6.5"
                        value={currentSample.environmental?.oxygen || ""}
                        onChange={(e) => updateEnvironmentalData("oxygen", Number.parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-chart-1" />
                    Field Notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Additional observations, behavior notes, habitat description..."
                    value={currentSample.notes}
                    onChange={(e) => setCurrentSample((prev) => ({ ...prev, notes: e.target.value }))}
                    rows={4}
                  />
                </CardContent>
              </Card>

              {/* Save Sample */}
              <div className="flex gap-2">
                <Button onClick={saveSample} className="flex-1 bg-secondary hover:bg-secondary/90">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Save Sample
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCollecting(false)
                    setCurrentSample({ environmental: {}, notes: "", collector: "Field Researcher" })
                    setCapturedPhotos([])
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="samples" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Collected Samples ({samples.length})</CardTitle>
              <CardDescription>Review and manage your field samples</CardDescription>
            </CardHeader>
            <CardContent>
              {samples.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No samples collected yet. Start collecting data to see samples here.
                </div>
              ) : (
                <div className="space-y-4">
                  {samples.map((sample) => (
                    <div key={sample.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span className="font-medium">
                            {sample.location.latitude.toFixed(4)}, {sample.location.longitude.toFixed(4)}
                          </span>
                        </div>
                        <Badge
                          variant={
                            sample.status === "synced"
                              ? "default"
                              : sample.status === "completed"
                                ? "secondary"
                                : sample.status === "failed"
                                  ? "destructive"
                                  : "outline"
                          }
                        >
                          {sample.status === "synced" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {sample.status === "failed" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {sample.status === "draft" && <Clock className="h-3 w-3 mr-1" />}
                          {sample.status}
                        </Badge>
                      </div>

                      {sample.species && (
                        <div className="mb-2">
                          <span className="text-sm font-medium text-secondary">{sample.species.name}</span>
                          <span className="text-xs text-muted-foreground ml-2">
                            ({sample.species.confidence.toFixed(1)}% confidence)
                          </span>
                        </div>
                      )}

                      <div className="text-xs text-muted-foreground">
                        {sample.timestamp.toLocaleString()} • Depth: {sample.location.depth?.toFixed(1)}m
                      </div>

                      {sample.notes && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{sample.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sync" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-chart-2" />
                Sync Queue ({syncQueue.length})
              </CardTitle>
              <CardDescription>
                {isOnline ? "Data will sync automatically when online" : "Offline - data queued for sync"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {syncQueue.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">All data is synced. No items in queue.</div>
              ) : (
                <div className="space-y-3">
                  {syncQueue.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        <div>
                          <div className="text-sm font-medium capitalize">{item.type}</div>
                          <div className="text-xs text-muted-foreground">{item.timestamp.toLocaleString()}</div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.status}
                      </Badge>
                    </div>
                  ))}

                  <Button className="w-full mt-4 bg-transparent" disabled={!isOnline} variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Force Sync All
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Field Collection Settings</CardTitle>
              <CardDescription>Configure data collection preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-sync when online</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically upload data when connection is available
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>GPS high accuracy mode</Label>
                  <p className="text-sm text-muted-foreground">Use more battery for better location accuracy</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Offline species identification</Label>
                  <p className="text-sm text-muted-foreground">Cache AI models for offline use</p>
                </div>
                <Switch />
              </div>

              <div className="space-y-2">
                <Label>Default collector name</Label>
                <Input defaultValue="Field Researcher" />
              </div>

              <div className="space-y-2">
                <Label>Photo quality</Label>
                <Select defaultValue="high">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (faster upload)</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High (better analysis)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
