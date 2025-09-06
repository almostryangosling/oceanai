"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Upload,
  Database,
  FileText,
  Calendar,
  Merge,
  Download,
  Eye,
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock,
  FileSpreadsheet,
  FileImage,
  File,
} from "lucide-react"

interface Dataset {
  id: string
  name: string
  type: string
  source: string
  size: string
  lastUpdated: string
  status: "active" | "processing" | "error"
  description: string
  format: string
  records: number
}

const availableDatasets: Dataset[] = [
  {
    id: "1",
    name: "Arabian Sea Temperature Data 2024",
    type: "Oceanographic",
    source: "CMLRE Buoys",
    size: "2.4 GB",
    lastUpdated: "2024-01-15",
    status: "active",
    description: "High-resolution temperature measurements from 45 monitoring stations",
    format: "CSV",
    records: 1250000,
  },
  {
    id: "2",
    name: "Bay of Bengal Fish Survey",
    type: "Fisheries",
    source: "Research Vessel Data",
    size: "890 MB",
    lastUpdated: "2024-01-12",
    status: "active",
    description: "Comprehensive fish species abundance and distribution data",
    format: "JSON",
    records: 45600,
  },
  {
    id: "3",
    name: "Coral Reef Health Assessment",
    type: "Biodiversity",
    source: "Underwater Surveys",
    size: "1.8 GB",
    lastUpdated: "2024-01-10",
    status: "processing",
    description: "Visual assessment and health metrics of coral reef ecosystems",
    format: "Mixed",
    records: 8900,
  },
  {
    id: "4",
    name: "Plankton eDNA Sequences",
    type: "Molecular",
    source: "Laboratory Analysis",
    size: "3.2 GB",
    lastUpdated: "2024-01-08",
    status: "active",
    description: "Environmental DNA sequences from plankton samples",
    format: "FASTA",
    records: 125000,
  },
  {
    id: "5",
    name: "Satellite Ocean Color Data",
    type: "Remote Sensing",
    source: "ISRO Satellites",
    size: "5.1 GB",
    lastUpdated: "2024-01-14",
    status: "active",
    description: "Chlorophyll-a and ocean productivity measurements",
    format: "NetCDF",
    records: 2800000,
  },
]

export default function DatasetIngestion() {
  const [selectedDatasets, setSelectedDatasets] = useState<string[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [mergeProgress, setMergeProgress] = useState(0)
  const [isMerging, setIsMerging] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const toggleDatasetSelection = (datasetId: string) => {
    setSelectedDatasets((prev) =>
      prev.includes(datasetId) ? prev.filter((id) => id !== datasetId) : [...prev, datasetId],
    )
  }

  const startMerge = () => {
    setIsMerging(true)
    setMergeProgress(0)

    // Simulate merge progress
    const interval = setInterval(() => {
      setMergeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsMerging(false)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split(".").pop()?.toLowerCase()
    switch (extension) {
      case "csv":
      case "xlsx":
      case "xls":
        return <FileSpreadsheet className="h-4 w-4" />
      case "jpg":
      case "jpeg":
      case "png":
      case "tiff":
        return <FileImage className="h-4 w-4" />
      default:
        return <File className="h-4 w-4" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-secondary" />
      case "processing":
        return <Clock className="h-4 w-4 text-accent" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      default:
        return <Database className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upload">Upload Files</TabsTrigger>
          <TabsTrigger value="select">Select Datasets</TabsTrigger>
          <TabsTrigger value="merge">Merge & Process</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                File Upload
              </CardTitle>
              <CardDescription>
                Drag and drop files or click to select. Supports CSV, JSON, NetCDF, FASTA, and image formats.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground mb-4">Maximum file size: 10GB per file</p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  accept=".csv,.json,.nc,.fasta,.jpg,.jpeg,.png,.tiff,.xlsx,.xls"
                />
                <Label htmlFor="file-upload">
                  <Button variant="outline" className="cursor-pointer bg-transparent">
                    Select Files
                  </Button>
                </Label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-medium mb-3">Uploaded Files ({uploadedFiles.length})</h4>
                  <ScrollArea className="h-48">
                    <div className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                          <div className="flex items-center gap-3">
                            {getFileIcon(file.name)}
                            <div>
                              <p className="font-medium text-sm">{file.name}</p>
                              <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setUploadedFiles((prev) => prev.filter((_, i) => i !== index))}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="select" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Available Datasets
              </CardTitle>
              <CardDescription>Select from our curated collection of marine research datasets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <Select>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="oceanographic">Oceanographic</SelectItem>
                    <SelectItem value="fisheries">Fisheries</SelectItem>
                    <SelectItem value="biodiversity">Biodiversity</SelectItem>
                    <SelectItem value="molecular">Molecular</SelectItem>
                    <SelectItem value="remote-sensing">Remote Sensing</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Search datasets..." className="flex-1" />
              </div>

              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {availableDatasets.map((dataset) => (
                    <Card key={dataset.id} className="p-4">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={selectedDatasets.includes(dataset.id)}
                          onCheckedChange={() => toggleDatasetSelection(dataset.id)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{dataset.name}</h4>
                            {getStatusIcon(dataset.status)}
                            <Badge variant="outline" className="text-xs">
                              {dataset.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{dataset.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Database className="h-3 w-3" />
                              {dataset.records.toLocaleString()} records
                            </span>
                            <span className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              {dataset.format}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {dataset.lastUpdated}
                            </span>
                            <span>{dataset.size}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="merge" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Merge className="h-5 w-5" />
                Dataset Merging & Processing
              </CardTitle>
              <CardDescription>Combine selected datasets and uploaded files for comprehensive analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Selected Datasets ({selectedDatasets.length})</h4>
                  <ScrollArea className="h-32 border rounded-lg p-3">
                    {selectedDatasets.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No datasets selected</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedDatasets.map((id) => {
                          const dataset = availableDatasets.find((d) => d.id === id)
                          return dataset ? (
                            <div key={id} className="text-sm flex items-center gap-2">
                              <Database className="h-3 w-3" />
                              {dataset.name}
                            </div>
                          ) : null
                        })}
                      </div>
                    )}
                  </ScrollArea>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Uploaded Files ({uploadedFiles.length})</h4>
                  <ScrollArea className="h-32 border rounded-lg p-3">
                    {uploadedFiles.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No files uploaded</p>
                    ) : (
                      <div className="space-y-2">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="text-sm flex items-center gap-2">
                            {getFileIcon(file.name)}
                            {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="merge-name">Merged Dataset Name</Label>
                  <Input id="merge-name" placeholder="Enter name for merged dataset" className="mt-1" />
                </div>

                <div>
                  <Label htmlFor="merge-description">Description</Label>
                  <Input
                    id="merge-description"
                    placeholder="Describe the purpose and contents of this merged dataset"
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Merge Strategy</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select merge strategy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="union">Union (combine all records)</SelectItem>
                        <SelectItem value="intersection">Intersection (common records only)</SelectItem>
                        <SelectItem value="temporal">Temporal alignment</SelectItem>
                        <SelectItem value="spatial">Spatial alignment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Output Format</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select output format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="json">JSON</SelectItem>
                        <SelectItem value="netcdf">NetCDF</SelectItem>
                        <SelectItem value="parquet">Parquet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {isMerging && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Processing datasets...</span>
                    <span className="text-sm text-muted-foreground">{mergeProgress}%</span>
                  </div>
                  <Progress value={mergeProgress} className="w-full" />
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={startMerge}
                  disabled={(selectedDatasets.length === 0 && uploadedFiles.length === 0) || isMerging}
                  className="flex items-center gap-2"
                >
                  <Merge className="h-4 w-4" />
                  {isMerging ? "Processing..." : "Start Merge"}
                </Button>
                <Button variant="outline">Preview Merge</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
