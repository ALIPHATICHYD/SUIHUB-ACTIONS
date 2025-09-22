import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, Rocket, RotateCcw } from "lucide-react"

const deployments = [
  {
    id: 1,
    name: "web-app-frontend",
    status: "success",
    environment: "production",
    commit: "a1b2c3d",
    timestamp: "2 minutes ago",
    duration: "1m 23s",
  },
  {
    id: 2,
    name: "api-service",
    status: "running",
    environment: "staging",
    commit: "e4f5g6h",
    timestamp: "5 minutes ago",
    duration: "2m 45s",
  },
  {
    id: 3,
    name: "worker-service",
    status: "failed",
    environment: "production",
    commit: "i7j8k9l",
    timestamp: "10 minutes ago",
    duration: "45s",
  },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "success":
      return <CheckCircle className="w-4 h-4 text-green-600" />
    case "failed":
      return <XCircle className="w-4 h-4 text-destructive" />
    case "running":
      return <Clock className="w-4 h-4 text-blue-600" />
    default:
      return <Clock className="w-4 h-4 text-muted-foreground" />
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "success":
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          Success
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
      return <Badge variant="outline">Unknown</Badge>
  }
}

export function DeploymentStatus() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Deployment Status</CardTitle>
        <Button size="sm" className="bg-primary hover:bg-primary/90">
          <Rocket className="w-4 h-4 mr-2" />
          New Deploy
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {deployments.map((deployment) => (
            <div key={deployment.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                {getStatusIcon(deployment.status)}
                <div>
                  <h3 className="font-medium text-foreground">{deployment.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{deployment.environment}</span>
                    <span>•</span>
                    <span>{deployment.commit}</span>
                    <span>•</span>
                    <span>{deployment.timestamp}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-muted-foreground">{deployment.duration}</span>
                {getStatusBadge(deployment.status)}
                {deployment.status === "failed" && (
                  <Button variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Retry
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
