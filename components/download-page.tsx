"use client"

import { useState } from "react"
import { Instagram, ArrowDown, HelpCircle, Clock, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { DownloadTutorialModal } from "./download-tutorial-modal"

interface DownloadItem {
  id: string
  url: string
  status: "downloading" | "completed" | "failed"
  progress: number
  type: "image" | "video"
  thumbnail?: string
  author?: string
  filename?: string
  createdAt: Date
}

interface DownloadPageProps {
  isLoggedIn?: boolean
  onShowLogin?: () => void
}

export function DownloadPage({ isLoggedIn = false, onShowLogin }: DownloadPageProps) {
  const [url, setUrl] = useState("")
  const [isDownloading, setIsDownloading] = useState(false)
  const [showTutorial, setShowTutorial] = useState(false)
  const [downloadQueue, setDownloadQueue] = useState<DownloadItem[]>([])
  const [recentDownloads, setRecentDownloads] = useState<DownloadItem[]>([
    {
      id: "1",
      url: "https://instagram.com/p/example1",
      status: "completed",
      progress: 100,
      type: "image",
      author: "@travel_blogger",
      filename: "旅行照片_by_travel_blogger.jpg",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: "2",
      url: "https://instagram.com/p/example2",
      status: "completed",
      progress: 100,
      type: "video",
      author: "@foodie_channel",
      filename: "美食教程_by_foodie.mp4",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    },
  ])

  const sampleFilenames = [
    "旅行Vlog_by_travel_blogger.mp4",
    "美食教程_by_foodie.mp4",
    "时尚穿搭_by_fashion_guru.jpg",
    "健身日常_by_fitness_pro.mp4",
    "宠物日记_by_pet_lover.jpg",
  ]

  const handleDownload = async () => {
    if (!url.trim()) return

    const randomFilename = sampleFilenames[Math.floor(Math.random() * sampleFilenames.length)]

    const newDownload: DownloadItem = {
      id: Date.now().toString(),
      url: url.trim(),
      status: "downloading",
      progress: 0,
      type: randomFilename.includes(".mp4") ? "video" : "image",
      author: "@user_" + Math.floor(Math.random() * 1000),
      filename: randomFilename,
      createdAt: new Date(),
    }

    setIsDownloading(true)
    setDownloadQueue((prev) => [...prev, newDownload])

    const progressInterval = setInterval(() => {
      setDownloadQueue((prev) =>
        prev.map((item) => {
          if (item.id === newDownload.id && item.status === "downloading") {
            const increment = Math.random() * 15 + 5 // 5-20% increments
            const newProgress = Math.min(item.progress + increment, 100)
            return { ...item, progress: newProgress }
          }
          return item
        }),
      )
    }, 500)

    setTimeout(() => {
      clearInterval(progressInterval)
      setDownloadQueue((prev) =>
        prev.map((item) => {
          if (item.id === newDownload.id) {
            return { ...item, status: "completed", progress: 100 }
          }
          return item
        }),
      )

      setTimeout(() => {
        setDownloadQueue((prev) => prev.filter((item) => item.id !== newDownload.id))
        setRecentDownloads((prev) => [{ ...newDownload, status: "completed", progress: 100 }, ...prev])
      }, 1500)

      setIsDownloading(false)
      setUrl("")
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-slate-700 text-white py-4 px-4 text-center">
        <h1 className="text-lg font-medium">首页</h1>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
              <Instagram className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <Input
                placeholder="请输入需要下载链接"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="border-0 border-b-2 border-gray-200 bg-transparent p-3 text-base rounded-none focus-visible:ring-0 focus-visible:border-slate-700 shadow-none placeholder:text-gray-400"
                disabled={isDownloading}
              />
            </div>
            <Button
              size="lg"
              onClick={handleDownload}
              disabled={!url.trim() || isDownloading}
              className="bg-slate-700 hover:bg-slate-800 text-white rounded-xl px-6 py-3 transition-all duration-200 hover:shadow-lg"
            >
              <ArrowDown className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {downloadQueue.length > 0 && (
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-slate-100">
                <Clock className="h-5 w-5 text-slate-700" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">下载队列</h3>
            </div>

            <div className="space-y-4">
              {downloadQueue.map((item) => (
                <div
                  key={item.id}
                  className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center">
                        {item.status === "downloading" ? (
                          <Loader2 className="h-5 w-5 text-white animate-spin" />
                        ) : (
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-base">{item.filename}</p>
                        <p className="text-sm text-gray-500">{item.author}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-slate-700">{Math.round(item.progress)}%</p>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-slate-600 to-slate-700 h-full transition-all duration-500 ease-out rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">最近下载</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTutorial(true)}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl px-4 py-2 flex items-center gap-2 transition-colors"
            >
              <HelpCircle className="h-4 w-4" />
              <span className="text-sm font-medium">如何下载？</span>
            </Button>
          </div>

          {!isLoggedIn || recentDownloads.length === 0 ? (
            <div className="bg-white rounded-xl p-10 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-base">暂无数据</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {recentDownloads.slice(0, 4).map((item, index) => (
                <Card
                  key={item.id}
                  className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group aspect-square rounded-xl"
                >
                  <div className="p-4 h-full flex flex-col">
                    <div
                      className={`flex-1 rounded-xl flex items-center justify-center text-white font-semibold text-base transition-all duration-200 ${
                        index % 4 === 0
                          ? "bg-blue-500 group-hover:bg-blue-600"
                          : index % 4 === 1
                            ? "bg-red-500 group-hover:bg-red-600"
                            : index % 4 === 2
                              ? "bg-green-500 group-hover:bg-green-600"
                              : "bg-purple-500 group-hover:bg-purple-600"
                      }`}
                    >
                      300 × 300
                    </div>
                    <div className="mt-3 space-y-1">
                      <p className="font-medium text-sm text-gray-900 truncate">{item.author}</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-xs text-green-600 font-medium">已完成</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <DownloadTutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </div>
  )
}
