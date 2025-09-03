"use client"

import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface ErrorModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  message: string
  onConfirm?: () => void
}

export function ErrorModal({ open, onOpenChange, title, message, onConfirm }: ErrorModalProps) {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm()
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            {title || "错误"}
          </DialogTitle>
        </DialogHeader>
        <div className="text-center py-4">
          <p className="text-foreground">{message}</p>
        </div>
        <DialogFooter>
          <Button onClick={handleConfirm} className="w-full">
            确定
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
