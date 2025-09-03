"use client"

import { useState } from "react"
import { ArrowLeft, ChevronRight, Lock, Mail, Smartphone, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { DeleteAccountModal } from "@/components/modals/delete-account-modal"
import { ErrorModal } from "@/components/modals/error-modal"

interface AccountSecurityPageProps {
  onBack: () => void
  onNavigate: (page: string) => void
}

export function AccountSecurityPage({ onBack, onNavigate }: AccountSecurityPageProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)

  const handleDeleteAccount = () => {
    // Show error modal after account deletion
    setShowErrorModal(true)
  }

  const securityItems = [
    {
      id: "password",
      icon: Lock,
      title: "修改密码",
      onClick: () => onNavigate("change-password"),
    },
    {
      id: "email",
      icon: Mail,
      title: "绑定邮箱",
      subtitle: "未绑定",
      hasSwitch: true,
      onClick: () => onNavigate("bind-email"),
    },
    {
      id: "devices",
      icon: Smartphone,
      title: "管理登录设备",
      onClick: () => onNavigate("manage-devices"),
    },
    {
      id: "delete",
      icon: Trash2,
      title: "注销账户",
      isDestructive: true,
      onClick: () => setShowDeleteModal(true),
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-1">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">账户与安全</h1>
        </div>
      </div>

      <div className="p-4 space-y-2">
        {securityItems.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.id}
              className="p-4 border border-border cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={item.onClick}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.isDestructive ? "bg-destructive/10" : "bg-primary/10"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${item.isDestructive ? "text-destructive" : "text-primary"}`} />
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${item.isDestructive ? "text-destructive" : "text-foreground"}`}>
                    {item.title}
                  </p>
                  {item.subtitle && <p className="text-sm text-muted-foreground">{item.subtitle}</p>}
                </div>
                {item.hasSwitch ? <Switch /> : <ChevronRight className="h-5 w-5 text-muted-foreground" />}
              </div>
            </Card>
          )
        })}
      </div>

      <DeleteAccountModal open={showDeleteModal} onOpenChange={setShowDeleteModal} onConfirm={handleDeleteAccount} />

      <ErrorModal open={showErrorModal} onOpenChange={setShowErrorModal} message="该用户已注销" />
    </div>
  )
}
