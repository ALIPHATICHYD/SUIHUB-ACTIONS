import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Upload, Zap, Shield, Database, GitBranch } from "lucide-react"

export function DashboardOverview() {
  const features = [
    {
      icon: Upload,
      title: "File Upload & Storage",
      description: "Upload your project files and store them securely using Walrus decentralized storage.",
      status: "Active",
    },
    {
      icon: Github,
      title: "GitHub Integration",
      description: "Connect your GitHub repositories for seamless import and version control.",
      status: "Active",
    },
    {
      icon: GitBranch,
      title: "Version Control",
      description: "Track deployments and rollbacks with integrated GitHub commit history.",
      status: "Active",
    },
    {
      icon: Zap,
      title: "Automated Deployments",
      description: "Trigger deployments automatically through GitHub Actions workflows.",
      status: "Coming Soon",
    },
    {
      icon: Database,
      title: "Decentralized Storage",
      description: "Leverage Walrus for secure, censorship-resistant file storage.",
      status: "Active",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "End-to-end encryption and privacy-focused architecture.",
      status: "Active",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Welcome to SuiHub Actions</h1>
        <p className="text-muted-foreground text-lg">
          Decentralized deployment platform powered by Walrus and GitHub Actions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <feature.icon className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </div>
              <Badge
                variant={feature.status === "Active" ? "default" : "secondary"}
                className="w-fit"
              >
                {feature.status}
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            A streamlined workflow for decentralized application deployment
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">1. Upload Files</h3>
              <p className="text-sm text-muted-foreground">
                Upload your project files to Walrus decentralized storage
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Github className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">2. Connect GitHub</h3>
              <p className="text-sm text-muted-foreground">
                Import your GitHub repositories for version control
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">3. Deploy</h3>
              <p className="text-sm text-muted-foreground">
                Trigger automated deployments via GitHub Actions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}