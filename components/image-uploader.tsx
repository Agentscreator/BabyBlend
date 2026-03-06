"use client"

import { useState, useRef, useCallback } from "react"
import { Upload, X, User, Heart, Sparkles, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface ParentImage {
  file: File
  preview: string
}

export function ImageUploader() {
  const [parent1, setParent1] = useState<ParentImage | null>(null)
  const [parent2, setParent2] = useState<ParentImage | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const parent1Ref = useRef<HTMLInputElement>(null)
  const parent2Ref = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback(
    (parentNumber: 1 | 2) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && file.type.startsWith("image/")) {
        const preview = URL.createObjectURL(file)
        if (parentNumber === 1) {
          if (parent1?.preview) URL.revokeObjectURL(parent1.preview)
          setParent1({ file, preview })
        } else {
          if (parent2?.preview) URL.revokeObjectURL(parent2.preview)
          setParent2({ file, preview })
        }
      }
    },
    [parent1, parent2]
  )

  const removeImage = (parentNumber: 1 | 2) => {
    if (parentNumber === 1) {
      if (parent1?.preview) URL.revokeObjectURL(parent1.preview)
      setParent1(null)
    } else {
      if (parent2?.preview) URL.revokeObjectURL(parent2.preview)
      setParent2(null)
    }
    setShowResult(false)
  }

  const handleDrop = useCallback(
    (parentNumber: 1 | 2) => (e: React.DragEvent) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (file && file.type.startsWith("image/")) {
        const preview = URL.createObjectURL(file)
        if (parentNumber === 1) {
          if (parent1?.preview) URL.revokeObjectURL(parent1.preview)
          setParent1({ file, preview })
        } else {
          if (parent2?.preview) URL.revokeObjectURL(parent2.preview)
          setParent2({ file, preview })
        }
      }
    },
    [parent1, parent2]
  )

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Fake generation delay
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
    setShowResult(true)
  }

  const canGenerate = parent1 && parent2 && !isGenerating

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-mono">
          See Your Future Baby
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Upload clear photos of both parents and our AI will blend your
          features to show you what your future child might look like.
        </p>
      </div>

      {/* Upload Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Parent 1 */}
        <UploadCard
          label="Parent 1"
          parentImage={parent1}
          inputRef={parent1Ref}
          onFileSelect={handleFileSelect(1)}
          onRemove={() => removeImage(1)}
          onDrop={handleDrop(1)}
        />

        {/* Parent 2 */}
        <UploadCard
          label="Parent 2"
          parentImage={parent2}
          inputRef={parent2Ref}
          onFileSelect={handleFileSelect(2)}
          onRemove={() => removeImage(2)}
          onDrop={handleDrop(2)}
        />
      </div>

      {/* Generate Button */}
      <div className="flex justify-center mb-10">
        <Button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="h-14 px-10 bg-primary text-primary-foreground border-2 border-foreground font-bold text-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Blending Features...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Generate Baby Preview
            </>
          )}
        </Button>
      </div>

      {/* Result Section */}
      {showResult && (
        <div className="border-2 border-foreground bg-card rounded-lg p-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-6 w-6 text-primary fill-primary" />
            <h2 className="text-2xl font-bold text-foreground font-mono">
              Your Future Baby
            </h2>
            <Heart className="h-6 w-6 text-primary fill-primary" />
          </div>

          <div className="relative w-64 h-64 mx-auto mb-6 rounded-full border-4 border-primary overflow-hidden bg-muted">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-6">
                <Sparkles className="h-12 w-12 mx-auto mb-3 text-primary animate-pulse" />
                <p className="text-sm text-muted-foreground">
                  AI-generated preview would appear here
                </p>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground max-w-md mx-auto">
            This is a demonstration. In a real application, AI would analyze
            the facial features from both parents to generate a predicted image
            of your future child.
          </p>

          <Button
            variant="outline"
            className="mt-6 border-2 border-foreground"
            onClick={() => {
              setShowResult(false)
              setParent1(null)
              setParent2(null)
            }}
          >
            Try Again
          </Button>
        </div>
      )}
    </div>
  )
}

interface UploadCardProps {
  label: string
  parentImage: ParentImage | null
  inputRef: React.RefObject<HTMLInputElement | null>
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void
  onRemove: () => void
  onDrop: (e: React.DragEvent) => void
}

function UploadCard({
  label,
  parentImage,
  inputRef,
  onFileSelect,
  onRemove,
  onDrop,
}: UploadCardProps) {
  const [isDragging, setIsDragging] = useState(false)

  return (
    <div className="space-y-3">
      <label className="text-foreground font-semibold uppercase text-sm tracking-wider flex items-center gap-2">
        <User className="h-4 w-4" />
        {label}
      </label>

      <div
        className={`relative border-2 ${
          isDragging ? "border-primary bg-primary/5" : "border-foreground"
        } rounded-lg overflow-hidden transition-colors bg-card`}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          setIsDragging(false)
          onDrop(e)
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onFileSelect}
          className="hidden"
        />

        {parentImage ? (
          <div className="relative aspect-square">
            <Image
              src={parentImage.preview}
              alt={`${label} photo`}
              fill
              className="object-cover"
            />
            <button
              onClick={onRemove}
              className="absolute top-3 right-3 p-2 bg-background/90 rounded-full border-2 border-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => inputRef.current?.click()}
            className="w-full aspect-square flex flex-col items-center justify-center gap-4 hover:bg-muted/50 transition-colors cursor-pointer p-8"
          >
            <div className="p-4 rounded-full border-2 border-dashed border-muted-foreground">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="font-medium text-foreground">Upload Photo</p>
              <p className="text-sm text-muted-foreground mt-1">
                Drag & drop or click to browse
              </p>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}
