import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Server, Database, Globe } from "lucide-react"

const services = [
  {
    name: "Web Frontend",
    status: "healthy",
    uptime: "99.9%",
    responseTime: "120ms",
    icon: Globe,
  },
  {
    name: "API Gateway",
    status: "healthy",
    uptime: "99.8%",
    responseTime: "85ms",
    icon: Server,
  },
  {
    name: "Database",
    status: "warning",
    uptime: "99.5%",
    responseTime: "250ms",
    icon: Database,
  },
  {
    name: "Worker Queue",
    status: "healthy",
    uptime: "100%",
    responseTime: "45ms",
    icon: Activity,
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "healthy":
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          Healthy
        </Badge>
      )
    case "warning":
      return (
        <Badge variant="outline" className="border-yellow-200 text-yellow-800 bg-yellow-50">
          Warning
        </Badge>
      )
    case "error":
      return <Badge variant="destructive">Error</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

export function ServiceMonitoring() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Service Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{service.name}</h3>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{service.uptime} uptime</span>
                      <span>•</span>
                      <span>{service.responseTime}</span>
                    </div>
                  </div>
                </div>
                {getStatusBadge(service.status)}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
