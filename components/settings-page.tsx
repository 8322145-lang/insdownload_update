"use client"
import { useState } from "react"
import { ChevronRight, User, Shield, Bell, LogOut } from "lucide-react"
import { LogoutConfirmationModal } from "@/components/modals/logout-confirmation-modal"

interface SettingsPageProps {
  onNavigate: (page: string) => void
  onLogout: () => void
  username?: string
}

export function SettingsPage({ onNavigate, onLogout, username = "用户名" }: SettingsPageProps) {
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const settingsItems = [
    {
      id: "profile",
      icon: User,
      title: username,
      subtitle: "查看或编辑您的个人资料",
      onClick: () => onNavigate("profile"),
    },
    {
      id: "security",
      icon: Shield,
      title: "账户与安全",
      subtitle: "",
      onClick: () => onNavigate("account-security"),
    },
    {
      id: "notifications",
      icon: Bell,
      title: "通知设置",
      subtitle: "",
      onClick: () => onNavigate("notifications"),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-slate-700 px-4 py-3">
        <h1 className="text-lg font-medium text-white text-center">设置</h1>
      </div>

      <div className="p-4 space-y-3">
        <div className="space-y-2">
          {settingsItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className="p-4 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={item.onClick}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <Icon className="h-4 w-4 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.title}</p>
                    {item.subtitle && <p className="text-sm text-gray-500">{item.subtitle}</p>}
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            )
          })}
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-lg">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center gap-3 text-left hover:bg-gray-50 transition-colors p-0"
          >
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <LogOut className="h-4 w-4 text-red-600" />
            </div>
            <span className="font-medium text-red-600">退出登录</span>
          </button>
        </div>
      </div>

      <LogoutConfirmationModal open={showLogoutModal} onOpenChange={setShowLogoutModal} onConfirm={onLogout} />
    </div>
  )
}
