import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Clock, GitCommit, ExternalLink } from "lucide-react"

const gitActions = [
  {
    id: 1,
    workflow: "CI/CD Pipeline",
    branch: "main",
    commit: "feat: add user authentication",
    commitHash: "a1b2c3d",
    status: "success",
    timestamp: "3 minutes ago",
    duration: "2m 15s",
    author: "john.doe",
  },
  {
    id: 2,
    workflow: "Test Suite",
    branch: "feature/api-updates",
    commit: "fix: resolve API endpoint issues",
    commitHash: "e4f5g6h",
    status: "running",
    timestamp: "8 minutes ago",
    duration: "1m 30s",
    author: "jane.smith",
  },
  {
    id: 3,
    workflow: "Security Scan",
    branch: "main",
    commit: "chore: update dependencies",
    commitHash: "i7j8k9l",
    status: "failed",
    timestamp: "15 minutes ago",
    duration: "45s",
    author: "bob.wilson",
  },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "success":
      return <CheckCircle className="w-4 h-4 text-green-600" />
    case "failed":
      return <XCircle className="w-4 h-4 text-destructive" />
    case "running":
      return <Clock className="w-4 h-4 text-blue-600 animate-spin" />
    default:
      return <Clock className="w-4 h-4 text-muted-foreground" />
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "success":
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          Passed
        </Badge>
      )
    case "failed":
      return <Badge variant="destructive">Failed</Badge>
    case "running":
      return (
        <Badge variant="outline" className="border-blue-200 text-blue-800">
          Running
        </Badge>
      )
    default:
      return <Badge variant="outline">Pending</Badge>
  }
}

export function GitActionsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Git Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {gitActions.map((action) => (
            <div
              key={action.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                {getStatusIcon(action.status)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-foreground">{action.workflow}</h3>
                    <Badge variant="outline" className="text-xs">
                      {action.branch}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-1">
                    <GitCommit className="w-3 h-3" />
                    <span className="font-mono text-xs">{action.commitHash}</span>
                    <span>{action.commit}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>by {action.author}</span>
                    <span>•</span>
                    <span>{action.timestamp}</span>
                    <span>•</span>
                    <span>{action.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {getStatusBadge(action.status)}
                <Button variant="ghost" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
