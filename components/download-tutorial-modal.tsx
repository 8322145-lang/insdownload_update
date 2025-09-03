"use client"
import { X, Smartphone, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface DownloadTutorialModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DownloadTutorialModal({ isOpen, onClose }: DownloadTutorialModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <Card className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border-0 overflow-hidden">
        <div className="gradient-primary p-6 text-white relative">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <h2 className="text-2xl font-bold">下载教程</h2>
          <p className="text-white/90 mt-2">简单几步，轻松下载</p>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
              1
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-lg text-gray-900">打开应用</h3>
              <p className="text-gray-600">打开"Instagram"并找到post, reel或者IGTV。</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Smartphone className="h-4 w-4" />
                <span>在Instagram应用中</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
              2
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-lg text-gray-900">找到分享按钮</h3>
              <p className="text-gray-600">点击"分享"按钮。</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Share2 className="h-4 w-4" />
                <span>复制链接</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
              3
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold text-lg text-gray-900">粘贴链接</h3>
              <p className="text-gray-600">将复制的链接粘贴到上方输入框中，点击下载即可。</p>
            </div>
          </div>
        </div>

        <div className="p-6 pt-0">
          <Button
            onClick={onClose}
            className="w-full gradient-primary text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all"
          >
            我知道了
          </Button>
        </div>
      </Card>
    </div>
  )
}
