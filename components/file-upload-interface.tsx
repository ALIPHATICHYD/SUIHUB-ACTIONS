"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, Github, FolderOpen } from "lucide-react"
import { useState } from "react"

export function FileUploadInterface() {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    // Handle file drop logic here
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Files</CardTitle>
        <CardDescription>Deploy your project files or connect to GitHub</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Drag and Drop Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Drop files here</h3>
          <p className="text-muted-foreground mb-4">Drag and drop your project files or click to browse</p>
          <Button variant="outline">
            <FolderOpen className="w-4 h-4 mr-2" />
            Browse Files
          </Button>
        </div>

        {/* GitHub Integration */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Github className="w-5 h-5" />
            <Label className="text-base font-semibold">Connect GitHub Repository</Label>
          </div>
          <div className="flex space-x-2">
            <Input placeholder="https://github.com/username/repository" className="flex-1" />
            <Button>
              <Github className="w-4 h-4 mr-2" />
              Connect
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
