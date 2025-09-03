"use client"

import { useState } from "react"
import { Plus, Search, Check, ArrowLeft, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CreateCategoryModal } from "@/components/modals/create-category-modal"
import { SortMenuModal } from "@/components/modals/sort-menu-modal"

const mediaTypes = [
  { id: "pictures", label: "图片" },
  { id: "videos", label: "视频" },
  { id: "authors", label: "作者" },
]

const categories = [
  { id: "all", label: "全部" },
  { id: "travel", label: "旅行" },
  { id: "pets", label: "宠物" },
  { id: "home", label: "家居" },
]

const mockMediaItems = [
  { id: 1, type: "image", category: "travel", selected: true },
  { id: 2, type: "image", category: "travel", selected: true },
  { id: 3, type: "image", category: "pets", selected: true },
  { id: 4, type: "video", category: "home", selected: false },
  { id: 5, type: "image", category: "travel", selected: true },
  { id: 6, type: "video", category: "pets", selected: false },
]

const mockAuthors = [
  { id: 1, username: "@travel_blogger", mediaCount: 15 },
  { id: 2, username: "@foodie_channel", mediaCount: 8 },
  { id: 3, username: "@artist_space", mediaCount: 23 },
]

const sortOptions = [
  { id: "time-new", label: "时间 (新到旧)" },
  { id: "name-az", label: "名称 (A-Z)" },
]

export function MediaLibrary() {
  const [activeType, setActiveType] = useState("pictures")
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedAuthor, setSelectedAuthor] = useState<string | null>(null)
  const [selectedItems, setSelectedItems] = useState<number[]>([1, 2, 3, 5])
  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false)
  const [showSortModal, setShowSortModal] = useState(false)
  const [selectedSort, setSelectedSort] = useState("time-new")

  const toggleItemSelection = (id: number) => {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const handleCreateCategory = (name: string, description: string) => {
    console.log("Creating category:", name, description)
    // Add category creation logic here
  }

  if (selectedAuthor) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-slate-700 px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedAuthor(null)}
              className="p-1 text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-medium text-white">{selectedAuthor}</h1>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-square relative overflow-hidden bg-white border border-gray-200 rounded-lg"
              >
                <div
                  className={`w-full h-full flex items-center justify-center text-white font-medium ${
                    item === 3 ? "bg-red-400" : "bg-blue-400"
                  }`}
                >
                  300 × 300
                </div>
                {selectedItems.includes(item) && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-slate-700 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors">
            删除
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-slate-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-medium text-white">媒体库</h1>
          <div className="flex items-center gap-2">
            <button className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setShowSortModal(true)}
            >
              <Filter className="h-5 w-5" />
            </button>
            <button
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setShowCreateCategoryModal(true)}
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200">
          {mediaTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                activeType === type.id ? "bg-slate-700 text-white" : "text-gray-600 hover:text-slate-700"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {activeType === "authors" ? (
          /* Simplified authors list */
          <div className="space-y-3">
            {mockAuthors.map((author) => (
              <div
                key={author.id}
                className="p-4 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setSelectedAuthor(author.username)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{author.username}</p>
                    <p className="text-sm text-gray-500">{author.mediaCount} 个媒体文件</p>
                  </div>
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <span className="text-slate-700 font-medium text-sm">{author.mediaCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === category.id
                      ? "bg-slate-700 text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {mockMediaItems
                .filter((item) => activeCategory === "all" || item.category === activeCategory)
                .filter((item) => (activeType === "pictures" ? item.type === "image" : item.type === "video"))
                .map((item) => (
                  <div
                    key={item.id}
                    className="aspect-square relative overflow-hidden bg-white border border-gray-200 rounded-lg cursor-pointer"
                    onClick={() => toggleItemSelection(item.id)}
                  >
                    <div className="w-full h-full bg-blue-400 flex items-center justify-center text-white font-medium">
                      300 × 300
                    </div>
                    {selectedItems.includes(item.id) && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-slate-700 rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </>
        )}
      </div>

      <CreateCategoryModal
        open={showCreateCategoryModal}
        onOpenChange={setShowCreateCategoryModal}
        onConfirm={handleCreateCategory}
      />

      <SortMenuModal
        open={showSortModal}
        onOpenChange={setShowSortModal}
        options={sortOptions}
        selectedOption={selectedSort}
        onSelect={setSelectedSort}
      />
    </div>
  )
}
