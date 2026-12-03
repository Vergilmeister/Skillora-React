import React, { useEffect } from 'react'
import { X } from 'lucide-react'

// Reusable dialog shell; children supply each page's modal-specific content.
export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  // Prevent background scrolling while the dialog is open, and always restore it.
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  // Width presets let callers choose a dialog size without custom styling.
  const sizeMap = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-3xl',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(8,14,12,0.85)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className={`w-full ${sizeMap[size]} bg-[#111D18] border border-[#24362D] rounded-2xl shadow-2xl max-h-[90vh] flex flex-col`}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#24362D]">
          <h2 className="text-lg font-semibold text-[#F1F7F3]">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#91A49A] hover:text-[#F1F7F3] hover:bg-[#17251F] transition-all"
          >
            <X size={18} />
          </button>
        </div>
        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {children}
        </div>
      </div>
    </div>
  )
}
