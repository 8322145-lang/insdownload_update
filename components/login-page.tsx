"use client"

import { useState } from "react"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface LoginPageProps {
  onBack: () => void
  onLogin: () => void
  onRegister: () => void
}

export function LoginPage({ onBack, onLogin, onRegister }: LoginPageProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) return

    setIsLoading(true)
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false)
      onLogin()
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-1">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">登录</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Login Form */}
        <Card className="p-6 space-y-6 border border-border">
          <div className="space-y-4">
            <div className="space-y-2">
              <Input
                placeholder="用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 text-base bg-background border border-input"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2 relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-base bg-background border border-input pr-12"
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <Button
            onClick={handleLogin}
            disabled={!username.trim() || !password.trim() || isLoading}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium"
          >
            {isLoading ? "登录中..." : "登录"}
          </Button>
        </Card>

        {/* Register Link */}
        <div className="text-center">
          <button
            onClick={onRegister}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            disabled={isLoading}
          >
            没有账号?去注册
          </button>
        </div>
      </div>
    </div>
  )
}
