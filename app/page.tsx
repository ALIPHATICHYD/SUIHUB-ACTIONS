import { ProjectList } from "@/components/project-list"
import { FileUploadInterface } from "@/components/file-upload-interface"
import { VersionControl } from "@/components/version-control"
import { DomainSetup } from "@/components/domain-setup"
import { UserProfile } from "@/components/user-profile"
import { NotificationPanel } from "@/components/notification-panel"

export default function WalrusDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with User Profile and Notifications */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-foreground">Walrus</h1>
            <span className="text-sm text-muted-foreground">Deployment Platform</span>
          </div>
          <div className="flex items-center space-x-4">
            <NotificationPanel />
            <UserProfile />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Landing/Dashboard: Project list with upload and deployment status */}
        <section>
          <ProjectList />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* File Upload Interface */}
          <section>
            <FileUploadInterface />
          </section>

          {/* Version Control */}
          <section>
            <VersionControl />
          </section>
        </div>

        {/* Domain Setup */}
        <section>
          <DomainSetup />
        </section>
      </main>
    </div>
  )
}
