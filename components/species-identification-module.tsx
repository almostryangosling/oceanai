"use client"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Camera,
  Upload,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Download,
  Play,
  Trash2,
  Eye,
  FileImage,
  Microscope,
  Target,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react"

interface SpeciesResult {
  id: string
  species: string
  scientificName: string
  confidence: number
  habitat: string
  status: "processing" | "completed" | "failed"
  morphometrics?: {
    length: number
    width: number
    area: number
    perimeter: number
    circularity: number
  }
}

interface UploadedImage {
  id: string
  file: File
  preview: string
  type: "general" | "otolith"
  status: "pending" | "processing" | "completed" | "failed"
  result?: SpeciesResult
}

export default function SpeciesIdentificationModule() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState(100)
  const [isProcessing, setIsProcessing] = useState(false)
  const [batchProcessing, setBatchProcessing] = useState(false)
  const [analysisType, setAnalysisType] = useState<"general" | "otolith">("general")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  // Sample species identification results
  const sampleResults: SpeciesResult[] = [
    {
      id: "1",
      species: "Indian Mackerel",
      scientificName: "Rastrelliger kanagurta",
      confidence: 94.2,
      habitat: "Pelagic, coastal waters",
      status: "completed",
      morphometrics: {
        length: 15.2,
        width: 4.8,
        area: 58.4,
        perimeter: 42.1,
        circularity: 0.83,
      },
    },
    {
      id: "2",
      species: "Pomfret",
      scientificName: "Pampus argenteus",
      confidence: 87.6,
      habitat: "Demersal, continental shelf",
      status: "completed",
    },
    {
      id: "3",
      species: "Processing...",
      scientificName: "",
      confidence: 0,
      habitat: "",
      status: "processing",
    },
  ]

  const handleFileUpload = useCallback(
    (files: FileList | null, type: "general" | "otolith" = analysisType) => {
      if (!files) return

      const newImages: UploadedImage[] = Array.from(files).map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        preview: URL.createObjectURL(file),
        type,
        status: "pending",
      }))

      setUploadedImages((prev) => [...prev, ...newImages])
    },
    [analysisType],
  )

  const processImage = async (imageId: string) => {
    setUploadedImages((prev) => prev.map((img) => (img.id === imageId ? { ...img, status: "processing" } : img)))

    // Simulate AI processing
    setTimeout(() => {
      const randomResult = sampleResults[Math.floor(Math.random() * sampleResults.length)]
      setUploadedImages((prev) =>
        prev.map((img) =>
          img.id === imageId
            ? {
                ...img,
                status: "completed",
                result: { ...randomResult, id: imageId, status: "completed" },
              }
            : img,
        ),
      )
    }, 3000)
  }

  const processBatch = async () => {
    setBatchProcessing(true)
    const pendingImages = uploadedImages.filter((img) => img.status === "pending")

    for (const image of pendingImages) {
      await processImage(image.id)
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Stagger processing
    }

    setBatchProcessing(false)
  }

  const removeImage = (imageId: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== imageId))
    if (selectedImage === imageId) {
      setSelectedImage(null)
    }
  }

  const selectedImageData = uploadedImages.find((img) => img.id === selectedImage)

  return (
    <div className="space-y-6">
      <Tabs
        value={analysisType}
        onValueChange={(value) => setAnalysisType(value as "general" | "otolith")}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="general">General Species ID</TabsTrigger>
          <TabsTrigger value="otolith">Otolith Morphometrics</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-secondary" />
                Image Upload & Capture
              </CardTitle>
              <CardDescription>
                Upload images or capture from camera for AI-powered species identification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => fileInputRef.current?.click()} className="bg-secondary hover:bg-secondary/90">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Images
                </Button>
                <Button onClick={() => cameraInputRef.current?.click()} variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Camera Capture
                </Button>
                {uploadedImages.filter((img) => img.status === "pending").length > 0 && (
                  <Button onClick={processBatch} disabled={batchProcessing} variant="outline">
                    {batchProcessing ? (
                      <>
                        <Clock className="h-4 w-4 mr-2 animate-spin" />
                        Processing Batch...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Process All ({uploadedImages.filter((img) => img.status === "pending").length})
                      </>
                    )}
                  </Button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
              />
            </CardContent>
          </Card>

          {/* Image Gallery & Results */}
          {uploadedImages.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Image Gallery */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileImage className="h-5 w-5 text-chart-1" />
                    Uploaded Images ({uploadedImages.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {uploadedImages.map((image) => (
                      <div
                        key={image.id}
                        className={`relative group cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
                          selectedImage === image.id ? "border-secondary" : "border-border hover:border-secondary/50"
                        }`}
                        onClick={() => setSelectedImage(image.id)}
                      >
                        <img
                          src={image.preview || "/placeholder.svg"}
                          alt="Uploaded specimen"
                          className="w-full h-24 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedImage(image.id)
                              }}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeImage(image.id)
                              }}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="absolute top-2 right-2">
                          {image.status === "pending" && (
                            <Badge variant="outline" className="text-xs">
                              Pending
                            </Badge>
                          )}
                          {image.status === "processing" && (
                            <Badge variant="secondary" className="text-xs">
                              <Clock className="h-3 w-3 mr-1 animate-spin" />
                              Processing
                            </Badge>
                          )}
                          {image.status === "completed" && (
                            <Badge variant="default" className="text-xs bg-secondary">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Done
                            </Badge>
                          )}
                          {image.status === "failed" && (
                            <Badge variant="destructive" className="text-xs">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Failed
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Image Viewer & Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-accent" />
                    Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedImageData ? (
                    <div className="space-y-4">
                      {/* Image Viewer */}
                      <div className="relative border rounded-lg overflow-hidden">
                        <img
                          src={selectedImageData.preview || "/placeholder.svg"}
                          alt="Selected specimen"
                          className="w-full h-48 object-contain bg-muted"
                          style={{ transform: `scale(${zoomLevel / 100})` }}
                        />
                        <div className="absolute top-2 right-2 flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setZoomLevel((prev) => Math.min(prev + 25, 200))}
                          >
                            <ZoomIn className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setZoomLevel((prev) => Math.max(prev - 25, 50))}
                          >
                            <ZoomOut className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Results */}
                      {selectedImageData.result && selectedImageData.status === "completed" && (
                        <div className="space-y-3">
                          <div className="p-4 bg-secondary/10 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-secondary">{selectedImageData.result.species}</h4>
                              <Badge variant="secondary">{selectedImageData.result.confidence}% confidence</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground italic">
                              {selectedImageData.result.scientificName}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">{selectedImageData.result.habitat}</p>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Download className="h-3 w-3 mr-1" />
                              Export Report
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => processImage(selectedImageData.id)}>
                              <RotateCw className="h-3 w-3 mr-1" />
                              Re-analyze
                            </Button>
                          </div>
                        </div>
                      )}

                      {selectedImageData.status === "processing" && (
                        <div className="text-center py-8">
                          <Clock className="h-8 w-8 text-secondary mx-auto mb-4 animate-spin" />
                          <p className="text-muted-foreground">AI analysis in progress...</p>
                          <Progress value={65} className="w-full mt-4" />
                        </div>
                      )}

                      {selectedImageData.status === "pending" && (
                        <div className="text-center py-8">
                          <Button
                            onClick={() => processImage(selectedImageData.id)}
                            className="bg-secondary hover:bg-secondary/90"
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Start Analysis
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      Select an image to view analysis results
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="otolith" className="space-y-6">
          {/* Otolith-specific upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Microscope className="h-5 w-5 text-chart-2" />
                Otolith Morphometric Analysis
              </CardTitle>
              <CardDescription>
                Upload high-resolution otolith images for detailed morphometric analysis and species classification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    setAnalysisType("otolith")
                    fileInputRef.current?.click()
                  }}
                  className="bg-chart-2 hover:bg-chart-2/90"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Otolith Images
                </Button>
                <Select defaultValue="standard">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Analysis type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard Morphometrics</SelectItem>
                    <SelectItem value="advanced">Advanced Shape Analysis</SelectItem>
                    <SelectItem value="comparative">Comparative Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Otolith-specific results */}
              {uploadedImages.filter((img) => img.type === "otolith").length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-4">Morphometric Results</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {uploadedImages
                      .filter((img) => img.type === "otolith" && img.result?.morphometrics)
                      .map((image) => (
                        <Card key={image.id} className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h5 className="font-medium">{image.result?.species}</h5>
                            <Badge variant="secondary">{image.result?.confidence}%</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>Length: {image.result?.morphometrics?.length}mm</div>
                            <div>Width: {image.result?.morphometrics?.width}mm</div>
                            <div>Area: {image.result?.morphometrics?.area}mm²</div>
                            <div>Perimeter: {image.result?.morphometrics?.perimeter}mm</div>
                            <div className="col-span-2">Circularity: {image.result?.morphometrics?.circularity}</div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline">
                              <Download className="h-3 w-3 mr-1" />
                              Export Data
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                          </div>
                        </Card>
                      ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Processing Queue */}
      {uploadedImages.some((img) => img.status === "processing") && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent animate-spin" />
              Processing Queue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedImages
                .filter((img) => img.status === "processing")
                .map((image) => (
                  <div key={image.id} className="flex items-center gap-4">
                    <img
                      src={image.preview || "/placeholder.svg"}
                      alt="Processing"
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Analyzing specimen...</p>
                      <Progress value={Math.random() * 100} className="w-full mt-1" />
                    </div>
                    <Badge variant="secondary">Processing</Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
