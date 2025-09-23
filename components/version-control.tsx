"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitCommit, RotateCcw, Clock } from "lucide-react"
import { useGitHub } from "./github-context"

export function VersionControl() {
  const { commits, selectedRepo } = useGitHub()

  const deploymentHistory = commits.length > 0 ? commits : [
    {
      id: "v1.2.3",
      commit: "abc123f",
      message: "Add new landing page design",
      timestamp: "2 hours ago",
      status: "active",
    },
    {
      id: "v1.2.2",
      commit: "def456a",
      message: "Fix mobile responsive issues",
      timestamp: "1 day ago",
      status: "previous",
    },
    {
      id: "v1.2.1",
      commit: "ghi789b",
      message: "Update API endpoints",
      timestamp: "3 days ago",
      status: "previous",
    },
  ]
  return (
    <Card>
      <CardHeader>
        <CardTitle>Version Control</CardTitle>
        <CardDescription>
          {selectedRepo ? `Deployment history for ${selectedRepo}` : "Deployment history and rollback options"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {deploymentHistory.map((deployment) => (
            <div key={deployment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <GitCommit className="w-4 h-4 text-muted-foreground" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-sm">{deployment.commit}</span>
                    <Badge variant={deployment.status === "active" ? "default" : "secondary"}>
                      {deployment.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{deployment.message}</p>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{deployment.timestamp}</span>
                  </div>
                </div>
              </div>
              {deployment.status !== "active" && (
                <Button variant="outline" size="sm">
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Rollback
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
