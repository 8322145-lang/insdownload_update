"use client"

import { Check } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

interface SortOption {
  id: string
  label: string
}

interface SortMenuModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  options: SortOption[]
  selectedOption: string
  onSelect: (optionId: string) => void
}

export function SortMenuModal({ open, onOpenChange, options, selectedOption, onSelect }: SortMenuModalProps) {
  const handleSelect = (optionId: string) => {
    onSelect(optionId)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs p-0 gap-0">
        <div className="py-2">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
            >
              <span className="text-sm font-medium text-foreground">{option.label}</span>
              {selectedOption === option.id && <Check className="h-4 w-4 text-primary" />}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
