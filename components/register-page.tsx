"use client"

import { useState } from "react"
import { ArrowLeft, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface RegisterPageProps {
  onBack: () => void
  onRegister: () => void
  onLogin: () => void
}

export function RegisterPage({ onBack, onRegister, onLogin }: RegisterPageProps) {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password.trim() || password !== confirmPassword) return

    setIsLoading(true)
    // Simulate registration process
    setTimeout(() => {
      setIsLoading(false)
      onRegister()
    }, 1500)
  }

  const isFormValid = username.trim() && email.trim() && password.trim() && password === confirmPassword

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="p-1">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">注册</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Register Form */}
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

            <div className="space-y-2">
              <Input
                type="email"
                placeholder="邮箱地址"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <div className="space-y-2 relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="确认密码"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 text-base bg-background border border-input pr-12"
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>

            {password && confirmPassword && password !== confirmPassword && (
              <p className="text-sm text-destructive">密码不匹配</p>
            )}
          </div>

          <Button
            onClick={handleRegister}
            disabled={!isFormValid || isLoading}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-medium"
          >
            {isLoading ? "注册中..." : "注册"}
          </Button>
        </Card>

        {/* Login Link */}
        <div className="text-center">
          <button
            onClick={onLogin}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            disabled={isLoading}
          >
            已有账号?去登录
          </button>
        </div>
      </div>
    </div>
  )
}
