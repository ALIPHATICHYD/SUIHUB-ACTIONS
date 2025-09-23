"use client"

import { useState } from "react"
import { ProjectList } from "@/components/project-list"
import { FileUploadInterface } from "@/components/file-upload-interface"
import { VersionControl } from "@/components/version-control"
import { DomainSetup } from "@/components/domain-setup"
import { UserProfile } from "@/components/user-profile"
import { NotificationPanel } from "@/components/notification-panel"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardOverview } from "@/components/dashboard-overview"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"

export default function WalrusDashboard() {
  const [activeView, setActiveView] = useState("upload")

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardOverview />
      case "upload":
        return <FileUploadInterface />
      case "version":
        return <VersionControl />
      case "projects":
        return <ProjectList />
      case "domain":
        return <DomainSetup />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <SidebarProvider>
      <DashboardSidebar activeView={activeView} setActiveView={setActiveView} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-gradient-to-r from-background via-background/95 to-card/50 backdrop-blur-sm">
          <SidebarTrigger className="-ml-1" />
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              SuiHub-Actions
            </h1>
            <span className="text-sm  text-white-500 font-bold">Deployment Platform</span>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <NotificationPanel />
            <UserProfile />
          </div>
        </header>
        <main className="flex-1 space-y-4 p-4">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
