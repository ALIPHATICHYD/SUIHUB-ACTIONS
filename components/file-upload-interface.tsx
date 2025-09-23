"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Github, FolderOpen, CheckCircle } from "lucide-react"
import { useState, useRef } from "react"
import { useSession, signIn, signOut } from "next-auth/react"
import { useGitHub } from "./github-context"

export function FileUploadInterface() {
  const { data: session, status } = useSession()
  const { selectedRepo, setSelectedRepo, setCommits } = useGitHub()
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [repos, setRepos] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isImported, setIsImported] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (selectedFiles) {
      setFiles(Array.from(selectedFiles))
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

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
    handleFileSelect(e.dataTransfer.files)
  }

  const fetchRepos = async () => {
    if (!session?.accessToken) return
    setIsLoading(true)
    try {
      const response = await fetch("https://api.github.com/user/repos", {
        headers: {
          Authorization: `Bearer ${session.accessToken as string}`,
        },
      })
      const data = await response.json()
      setRepos(data)
    } catch (error) {
      console.error("Error fetching repos:", error)
    }
    setIsLoading(false)
  }

  const fetchCommits = async (repo: string) => {
    if (!session?.accessToken) return
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=10`, {
        headers: {
          Authorization: `Bearer ${session.accessToken as string}`,
        },
      })
      const data = await response.json()
      setCommits(data.map((commit: any, index: number) => ({
        id: commit.sha.substring(0, 7),
        commit: commit.sha.substring(0, 7),
        message: commit.commit.message,
        timestamp: new Date(commit.commit.author.date).toLocaleString(),
        status: index === 0 ? "active" : "previous",
      })))
    } catch (error) {
      console.error("Error fetching commits:", error)
    }
  }

  const handleConnect = async () => {
    if (!session) {
      await signIn("github")
    } else {
      await fetchRepos()
    }
  }

  const handleImport = async () => {
    if (!session?.accessToken || !selectedRepo) return
    setIsLoading(true)
    try {
      await fetchCommits(selectedRepo)
      setIsImported(true)
    } catch (error) {
      console.error("Error importing repository:", error)
    }
    setIsLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Files</CardTitle>
        <CardDescription>Deploy your project files or connect to GitHub</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => handleFileSelect(e.target.files)}
          multiple
          style={{ display: "none" }}
        />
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
          <p className="text-muted-foreground mb-4">
            {files.length > 0 ? `${files.length} file(s) selected` : "Drag and drop your project files or click to browse"}
          </p>
          <Button variant="outline" onClick={handleBrowseClick}>
            <FolderOpen className="w-4 h-4 mr-2" />
            Browse Files
          </Button>
        </div>

        {/* GitHub Integration */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Github className="w-5 h-5" />
            <Label className="text-base font-semibold">Connect to GitHub</Label>
          </div>
          {!session ? (
            <Button onClick={handleConnect} disabled={status === "loading"}>
              <Github className="w-4 h-4 mr-2" />
              Connect to GitHub
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Connected as {session.user?.name}</p>
                <Button variant="outline" size="sm" onClick={() => signOut()}>
                  Disconnect
                </Button>
              </div>
              {repos.length === 0 ? (
                <Button onClick={fetchRepos} disabled={isLoading}>
                  Load Repositories
                </Button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Label>Select Repository to Import</Label>
                    <Select value={selectedRepo} onValueChange={setSelectedRepo}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a repository" />
                      </SelectTrigger>
                      <SelectContent>
                        {repos.map((repo) => (
                          <SelectItem key={repo.full_name} value={repo.full_name}>
                            {repo.full_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={handleImport}
                    disabled={!selectedRepo || isLoading}
                  >
                    {isLoading ? "Importing..." : isImported ? <><CheckCircle className="w-4 h-4 mr-2" /> Imported</> : "Import Repository"}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
