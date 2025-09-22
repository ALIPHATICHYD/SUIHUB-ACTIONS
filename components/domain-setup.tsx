"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Globe, Plus, Settings, ExternalLink } from "lucide-react"

const domains = [
  {
    domain: "myapp.walrus.site",
    type: "walrus",
    status: "active",
    ssl: true,
  },
  {
    domain: "myapp.com",
    type: "custom",
    status: "pending",
    ssl: false,
  },
]

export function DomainSetup() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Domain Management</CardTitle>
          <CardDescription>Configure custom domains and SSL certificates</CardDescription>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Domain
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Domains */}
        <div className="space-y-3">
          {domains.map((domain, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">{domain.domain}</span>
                    <Badge variant={domain.type === "walrus" ? "secondary" : "default"}>{domain.type}</Badge>
                    {domain.ssl && (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        SSL
                      </Badge>
                    )}
                  </div>
                  <Badge variant={domain.status === "active" ? "default" : "secondary"} className="mt-1">
                    {domain.status}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Visit
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="w-3 h-3 mr-1" />
                  Configure
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Domain */}
        <div className="space-y-4 pt-4 border-t border-border">
          <Label className="text-base font-semibold">Add Custom Domain</Label>
          <div className="flex space-x-2">
            <Input placeholder="yourdomain.com" className="flex-1" />
            <Button>Add Domain</Button>
          </div>
          <p className="text-sm text-muted-foreground">
            After adding your domain, you'll need to configure DNS records to point to Walrus.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
