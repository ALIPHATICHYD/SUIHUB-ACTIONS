"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Globe, GitBranch, Clock } from "lucide-react"

const projects = [
  {
    id: 1,
    name: "My Portfolio",
    status: "deployed",
    url: "portfolio.walrus.site",
    lastDeploy: "2 hours ago",
    branch: "main",
  },
  {
    id: 2,
    name: "E-commerce App",
    status: "building",
    url: "shop.walrus.site",
    lastDeploy: "Building...",
    branch: "develop",
  },
  {
    id: 3,
    name: "Blog Site",
    status: "failed",
    url: "blog.walrus.site",
    lastDeploy: "1 day ago",
    branch: "main",
  },
]

export function ProjectList() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Projects</CardTitle>
          <CardDescription>Manage your deployed projects and their status</CardDescription>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div>
                  <h3 className="font-semibold text-foreground">{project.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Globe className="w-3 h-3" />
                    <span>{project.url}</span>
                    <GitBranch className="w-3 h-3 ml-2" />
                    <span>{project.branch}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{project.lastDeploy}</span>
                  </div>
                </div>
                <Badge
                  variant={
                    project.status === "deployed"
                      ? "default"
                      : project.status === "building"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {project.status}
                </Badge>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
