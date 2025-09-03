"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

interface NotificationSettingsPageProps {
  onBack: () => void
}

export function NotificationSettingsPage({ onBack }: NotificationSettingsPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-1">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">通知设置</h1>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <Card className="p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">下载完成通知</p>
              <p className="text-sm text-muted-foreground">当下载完成时接收通知</p>
            </div>
            <Switch defaultChecked />
          </div>
        </Card>

        <Card className="p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">APP更新提醒</p>
              <p className="text-sm text-muted-foreground">当有新版本时接收提醒</p>
            </div>
            <Switch defaultChecked />
          </div>
        </Card>
      </div>
    </div>
  )
}
