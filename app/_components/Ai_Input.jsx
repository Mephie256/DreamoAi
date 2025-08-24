"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Globe, Paperclip, Plus, Send } from "lucide-react"

import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"

function useAutoResizeTextarea({ minHeight, maxHeight }) {
  const textareaRef = useRef(null)

  const adjustHeight = useCallback(
    (reset) => {
      const textarea = textareaRef.current
      if (!textarea) return

      if (reset) {
        textarea.style.height = `${minHeight}px`
        return
      }

      textarea.style.height = `${minHeight}px`
      const newHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight ?? Number.POSITIVE_INFINITY)
      )

      textarea.style.height = `${newHeight}px`
    },
    [minHeight, maxHeight]
  )

  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = `${minHeight}px`
    }
  }, [minHeight])

  useEffect(() => {
    const handleResize = () => adjustHeight()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [adjustHeight])

  return { textareaRef, adjustHeight }
}

const MIN_HEIGHT = 48
const MAX_HEIGHT = 164

const AnimatedPlaceholder = ({ showSearch }) => (
  <AnimatePresence mode="wait">
    <motion.p
      key={showSearch ? "search" : "message"}
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.1 }}
      className="pointer-events-none w-[120px] sm:w-[200px] text-xs sm:text-sm absolute text-slate-500"
    >
      {showSearch ? "Search the web..." : "Message Dreamo AI..."}
    </motion.p>
  </AnimatePresence>
)
// exporting the ai App Input Logic
export function AiInput({ onSendMessage }) {
  const [value, setValue] = useState("")
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: MIN_HEIGHT,
    maxHeight: MAX_HEIGHT,
  })
  const [showSearch, setShowSearch] = useState(true)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)

  const handelClose = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    setImagePreview(null)
  }

  const handelChange = (e) => {
    const file = e.target.files ? e.target.files[0] : null
    if (file) {
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = () => {
    if (value.trim() && onSendMessage) {
      onSendMessage(value.trim())
    }
    setValue("")
    adjustHeight(true)
  }

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  return (
    <div className="w-full py-2 sm:py-4 px-4 sm:px-0">
      <div className="relative max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl border rounded-[22px] border-slate-200 p-1 w-full mx-auto">
        <div className="relative rounded-2xl border border-slate-200 bg-white flex flex-col">
          <div
            className="overflow-y-auto"
            style={{ maxHeight: `${MAX_HEIGHT}px` }}
          >
            <div className="relative">
              <Textarea
                id="ai-input-04"
                value={value}
                placeholder=""
                className="w-full rounded-full border-none shadow-none bg-transparent px-3 sm:px-4 py-2 sm:py-3 text-slate-700 resize-none focus-visible:ring-0 leading-[1.2] text-sm sm:text-base"
                ref={textareaRef}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit()
                  }
                }}
                onChange={(e) => {
                  setValue(e.target.value)
                  adjustHeight()
                }}
              />
              {!value && (
                <div className="absolute left-3 sm:left-4 top-2 sm:top-3">
                  <AnimatedPlaceholder showSearch={showSearch} />
                </div>
              )}
            </div>
          </div>

          <div className="h-10 sm:h-12 bg-white rounded-b-xl">
            <div className="absolute left-2 sm:left-3 bottom-2 sm:bottom-3 flex items-center gap-1 sm:gap-2">
              <label
                className={cn(
                  "cursor-pointer relative rounded-full p-1.5 sm:p-2",
                  imagePreview
                    ? "bg-blue-100 border border-blue-500 text-blue-600"
                    : "bg-slate-100 text-slate-500 hover:text-slate-700 hover:bg-slate-200"
                )}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handelChange}
                  className="hidden"
                />
                <Paperclip
                  className={cn(
                    "w-3 h-3 sm:w-4 sm:h-4 transition-colors",
                    imagePreview ? "text-blue-600" : "text-slate-500"
                  )}
                />
                {imagePreview && (
                  <div className="absolute w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] top-12 sm:top-14 -left-3 sm:-left-4">
                    <Image
                      className="object-cover rounded-2xl"
                      src={imagePreview || "/picture1.jpeg"}
                      height={500}
                      width={500}
                      alt="additional image"
                    />
                    <button
                      onClick={handelClose}
                      className="bg-slate-200 text-slate-600 absolute -top-1 -left-1 shadow-lg rounded-full rotate-45"
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                )}
              </label>
              <button
                type="button"
                onClick={() => {
                  setShowSearch(!showSearch)
                }}
                className={cn(
                  "rounded-full transition-all flex items-center gap-1 sm:gap-2 px-1 sm:px-1.5 py-0.5 sm:py-1 border h-6 sm:h-8",
                  showSearch
                    ? "bg-blue-100 border-blue-500 text-blue-600"
                    : "bg-slate-100 border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-200"
                )}
              >
                <div className="w-3 h-3 sm:w-4 sm:h-4 flex items-center justify-center flex-shrink-0">
                  <motion.div
                    animate={{
                      rotate: showSearch ? 180 : 0,
                      scale: showSearch ? 1.1 : 1,
                    }}
                    whileHover={{
                      rotate: showSearch ? 180 : 15,
                      scale: 1.1,
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 10,
                      },
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 25,
                    }}
                  >
                    <Globe
                      className={cn(
                        "w-3 h-3 sm:w-4 sm:h-4",
                        showSearch ? "text-blue-600" : "text-inherit"
                      )}
                    />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {showSearch && (
                    <motion.span
                      initial={{ width: 0, opacity: 0 }}
                      animate={{
                        width: "auto",
                        opacity: 1,
                      }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs sm:text-sm overflow-hidden whitespace-nowrap text-blue-600 flex-shrink-0 hidden xs:inline"
                    >
                      Search
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
            <div className="absolute right-2 sm:right-3 bottom-2 sm:bottom-3">
              <button
                type="button"
                onClick={handleSubmit}
                className={cn(
                  "rounded-full p-1.5 sm:p-2 transition-colors",
                  value
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                )}
              >
                <Send className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
