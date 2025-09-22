"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, CheckCircle, XCircle, Clock, Settings } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "success",
    title: "Deployment Successful",
    message: "My Portfolio deployed to portfolio.walrus.site",
    timestamp: "2 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "error",
    title: "Deployment Failed",
    message: "Blog Site failed to deploy due to build errors",
    timestamp: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "info",
    title: "Domain Verified",
    message: "Custom domain myapp.com has been verified",
    timestamp: "3 hours ago",
    read: true,
  },
]

export function NotificationPanel() {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          <Button variant="ghost" size="sm">
            <Settings className="h-3 w-3" />
          </Button>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-80 overflow-y-auto">
          {notifications.map((notification) => (
            <DropdownMenuItem key={notification.id} className="flex items-start space-x-3 p-3">
              <div className="flex-shrink-0 mt-0.5">
                {notification.type === "success" && <CheckCircle className="h-4 w-4 text-green-600" />}
                {notification.type === "error" && <XCircle className="h-4 w-4 text-red-600" />}
                {notification.type === "info" && <Clock className="h-4 w-4 text-blue-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium">{notification.title}</p>
                  {!notification.read && <div className="w-2 h-2 bg-primary rounded-full"></div>}
                </div>
                <p className="text-xs text-muted-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
              </div>
            </DropdownMenuItem>
          ))}
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-center">
          <span className="w-full">View All Notifications</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
