"use client"

import { useState } from "react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { DownloadPage } from "@/components/download-page"
import { MediaLibrary } from "@/components/media-library"
import { LoginPage } from "@/components/login-page"
import { RegisterPage } from "@/components/register-page"
import { SettingsPage } from "@/components/settings-page"
import { AccountSecurityPage } from "@/components/account-security-page"
import { ChangePasswordPage } from "@/components/change-password-page"
import { NotificationSettingsPage } from "@/components/notification-settings-page"
import { ReportsPage } from "@/components/reports-page"

export default function Home() {
  const [activeTab, setActiveTab] = useState("download")
  const [currentPage, setCurrentPage] = useState("main") // main, login, register, settings pages
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("用户名")

  const handleLogin = () => {
    setIsLoggedIn(true)
    setCurrentPage("main")
  }

  const handleRegister = () => {
    setIsLoggedIn(true)
    setCurrentPage("main")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage("main")
    setActiveTab("download")
  }

  const handleShowLogin = () => {
    setCurrentPage("login")
  }

  const handleShowRegister = () => {
    setCurrentPage("register")
  }

  const handleBackToMain = () => {
    setCurrentPage("main")
  }

  const handleNavigateToSettings = (page: string) => {
    setCurrentPage(page)
  }

  const handleBackToSettings = () => {
    setCurrentPage("settings")
  }

  // Handle different page states
  if (currentPage === "login") {
    return <LoginPage onBack={handleBackToMain} onLogin={handleLogin} onRegister={handleShowRegister} />
  }

  if (currentPage === "register") {
    return <RegisterPage onBack={handleBackToMain} onRegister={handleRegister} onLogin={handleShowLogin} />
  }

  if (currentPage === "settings") {
    return <SettingsPage onNavigate={handleNavigateToSettings} onLogout={handleLogout} username={username} />
  }

  if (currentPage === "account-security") {
    return <AccountSecurityPage onBack={handleBackToSettings} onNavigate={handleNavigateToSettings} />
  }

  if (currentPage === "change-password") {
    return <ChangePasswordPage onBack={handleBackToSettings} onSuccess={handleBackToSettings} />
  }

  if (currentPage === "notifications") {
    return <NotificationSettingsPage onBack={handleBackToSettings} />
  }

  const renderPage = () => {
    switch (activeTab) {
      case "download":
        return <DownloadPage isLoggedIn={isLoggedIn} onShowLogin={handleShowLogin} />
      case "media":
        return <MediaLibrary />
      case "category":
        return <div className="p-4 text-center">分类页面开发中...</div>
      case "report":
        return <ReportsPage />
      case "settings":
        if (isLoggedIn) {
          setCurrentPage("settings")
          return null
        } else {
          return (
            <div className="p-4 text-center space-y-4">
              <p className="text-muted-foreground">请先登录以访问设置</p>
              <button onClick={handleShowLogin} className="text-primary hover:underline">
                去登录
              </button>
            </div>
          )
        }
      default:
        return <DownloadPage isLoggedIn={isLoggedIn} onShowLogin={handleShowLogin} />
    }
  }

  return (
    <div className="min-h-screen pb-20">
      {renderPage()}
      {!isLoggedIn && (
        <div className="fixed bottom-16 left-0 right-0 bg-gray-500 text-white text-center py-3 px-4">
          <span className="text-sm font-medium">请先登录！</span>
        </div>
      )}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
