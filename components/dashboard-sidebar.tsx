"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Upload, GitBranch, Folder, Globe, Home } from "lucide-react"

const navItems = [
  {
    title: "Dashboard",
    icon: Home,
    id: "dashboard",
  },
  {
    title: "File Upload",
    icon: Upload,
    id: "upload",
  },
  {
    title: "Version Control",
    icon: GitBranch,
    id: "version",
  },
  {
    title: "Projects",
    icon: Folder,
    id: "projects",
  },
  {
    title: "Domain Setup",
    icon: Globe,
    id: "domain",
  },
]

interface DashboardSidebarProps {
  activeView: string
  setActiveView: (view: string) => void
}

export function DashboardSidebar({ activeView, setActiveView }: DashboardSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
            <GitBranch className="h-5 w-5" />
          </div>
          <div>
            <span className="font-bold text-lg bg-gradient-to-r from-sidebar-foreground to-sidebar-foreground/80 bg-clip-text text-transparent">
              SuiHub 
              ACTIONS
            </span>
            <p className="text-xs text-sidebar-foreground/60">Deployment Platform</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activeView === item.id}
                    onClick={() => setActiveView(item.id)}
                    className="sidebar-menu-button"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}