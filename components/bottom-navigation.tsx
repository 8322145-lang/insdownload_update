"use client"
import { Download, ImageIcon, FolderOpen, BarChart3, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "download", label: "下载", icon: Download },
  { id: "media", label: "媒体库", icon: ImageIcon },
  { id: "category", label: "分类", icon: FolderOpen },
  { id: "report", label: "报告", icon: BarChart3 },
  { id: "settings", label: "设置", icon: Settings },
]

interface BottomNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2 px-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-2 py-1 transition-colors duration-200 min-w-[50px]",
                isActive ? "text-slate-700" : "text-gray-500",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
