"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface CreateCategoryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (name: string, description: string) => void
}

export function CreateCategoryModal({ open, onOpenChange, onConfirm }: CreateCategoryModalProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  const handleConfirm = () => {
    if (name.trim()) {
      onConfirm(name.trim(), description.trim())
      setName("")
      setDescription("")
      onOpenChange(false)
    }
  }

  const handleCancel = () => {
    setName("")
    setDescription("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">创建新分类</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            placeholder="例如:图片/视频"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-base"
          />
          <Input
            placeholder="例如:宠物"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="text-base"
          />
        </div>
        <DialogFooter className="flex-row gap-2 sm:gap-2">
          <Button variant="outline" onClick={handleCancel} className="flex-1 bg-transparent">
            取消
          </Button>
          <Button onClick={handleConfirm} disabled={!name.trim()} className="flex-1">
            确认
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
