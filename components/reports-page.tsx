"use client"

import { useState } from "react"
import { Medal, Calendar } from "lucide-react"

const mockTopBloggers = [
  { username: "@travel_blogger", rank: 1, downloads: 45 },
  { username: "@foodie_channel", rank: 2, downloads: 32 },
  { username: "@artist_space", rank: 3, downloads: 28 },
]

// Generate mock activity data for calendar
const generateActivityData = () => {
  const data = []
  const today = new Date()
  const startDate = new Date(today.getFullYear(), today.getMonth(), 1)
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()

  for (let i = 1; i <= daysInMonth; i++) {
    const activity = Math.floor(Math.random() * 5) // 0-4 activity levels
    data.push({
      day: i,
      activity,
      downloads: activity * Math.floor(Math.random() * 10) + Math.floor(Math.random() * 5),
    })
  }
  return data
}

export function ReportsPage() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [activityData] = useState(generateActivityData())

  const totalImages = 827
  const totalVideos = 123
  const mostActiveDay = 15

  const getActivityColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-gray-100"
      case 1:
        return "bg-slate-200"
      case 2:
        return "bg-slate-400"
      case 3:
        return "bg-slate-600"
      case 4:
        return "bg-slate-700"
      default:
        return "bg-slate-800"
    }
  }

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "text-yellow-500"
      case 2:
        return "text-gray-400"
      case 3:
        return "text-amber-600"
      default:
        return "text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-slate-700 px-4 py-3">
        <h1 className="text-lg font-medium text-white text-center">下载报告</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="p-4 bg-white border border-gray-200 rounded-lg">
          <div className="text-center space-y-3">
            <h2 className="text-base font-medium text-gray-900">下载总量</h2>
            <div className="flex justify-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-700">{totalImages}</div>
                <div className="text-sm text-gray-500">张图片</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-700">{totalVideos}</div>
                <div className="text-sm text-gray-500">个视频</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-lg">
          <div className="space-y-3">
            <h2 className="text-base font-medium text-gray-900">最爱博主TOP 3</h2>
            <div className="space-y-2">
              {mockTopBloggers.map((blogger) => (
                <div key={blogger.username} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Medal className={`h-5 w-5 ${getMedalColor(blogger.rank)}`} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{blogger.username}</p>
                    <p className="text-sm text-gray-500">{blogger.downloads} 次下载</p>
                  </div>
                  <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">
                    #{blogger.rank}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-lg">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-slate-700" />
              <h2 className="text-base font-medium text-gray-900">活跃日历</h2>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-7 gap-1">
                {activityData.map((day) => (
                  <button
                    key={day.day}
                    onClick={() => setSelectedDay(day.day)}
                    className={`aspect-square w-7 h-7 rounded transition-all hover:scale-110 ${getActivityColor(
                      day.activity,
                    )} ${selectedDay === day.day ? "ring-2 ring-slate-700 ring-offset-1" : ""}`}
                    title={`${day.day}日: ${day.downloads} 次下载`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>少</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div key={level} className={`w-3 h-3 rounded ${getActivityColor(level)}`} />
                  ))}
                </div>
                <span>多</span>
              </div>

              <p className="text-sm text-gray-500 text-center">点击方块查看详情</p>

              {selectedDay && (
                <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{selectedDay}日</span>: 下载了{" "}
                    {activityData.find((d) => d.day === selectedDay)?.downloads || 0} 个文件
                  </p>
                </div>
              )}

              <p className="text-sm text-center text-gray-500">
                本月最活跃的一天是<span className="font-medium text-gray-900">8月{mostActiveDay}日</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
