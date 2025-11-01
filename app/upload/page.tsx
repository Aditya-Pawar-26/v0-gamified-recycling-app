"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Upload, Camera, CheckCircle } from "lucide-react"
import Link from "next/link"

interface DetectionResult {
  material: string
  confidence: number
  points: number
  color: string
}

export default function UploadPage() {
  const [step, setStep] = useState<"upload" | "detecting" | "result">("upload")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [detectionResults, setDetectionResults] = useState<DetectionResult[]>([])
  const [topMaterial, setTopMaterial] = useState<DetectionResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const simulateAIDetection = () => {
    const materials: DetectionResult[] = [
      { material: "Plastic", confidence: 0.92, points: 10, color: "bg-blue-500" },
      { material: "Paper", confidence: 0.78, points: 5, color: "bg-amber-600" },
      { material: "Glass", confidence: 0.65, points: 15, color: "bg-cyan-400" },
      { material: "Metal", confidence: 0.43, points: 20, color: "bg-gray-500" },
      { material: "Organic", confidence: 0.21, points: 3, color: "bg-green-600" },
    ]

    setDetectionResults(materials)
    setTopMaterial(materials[0])
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        setStep("detecting")
        setTimeout(() => {
          simulateAIDetection()
          setStep("result")
        }, 2000)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleConfirm = async () => {
    if (!topMaterial) return

    try {
      const response = await fetch("/api/recycling/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          material: topMaterial.material,
          confidence: topMaterial.confidence,
          points: topMaterial.points,
          imageUrl: uploadedImage,
        }),
      })

      if (response.ok) {
        setTimeout(() => {
          window.location.href = "/dashboard"
        }, 1500)
      }
    } catch (error) {
      console.error("Error submitting recycling:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-green-100">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-foreground flex-1">Upload Recycling</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-8 space-y-6">
        {/* Step 1: Upload */}
        {step === "upload" && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Snap & Scan</h2>
              <p className="text-muted-foreground">Take a photo of what you're recycling</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="w-full p-8 border-2 border-dashed border-green-300 rounded-xl flex flex-col items-center gap-3 hover:bg-green-50 transition"
              >
                <Camera className="w-8 h-8 text-green-600" />
                <span className="font-semibold text-foreground">Take Photo</span>
                <span className="text-sm text-muted-foreground">Use your camera</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-8 border-2 border-dashed border-green-300 rounded-xl flex flex-col items-center gap-3 hover:bg-green-50 transition"
              >
                <Upload className="w-8 h-8 text-green-600" />
                <span className="font-semibold text-foreground">Upload Image</span>
                <span className="text-sm text-muted-foreground">From your gallery</span>
              </button>
            </div>

            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        )}

        {/* Step 2: Detecting */}
        {step === "detecting" && uploadedImage && (
          <div className="space-y-6">
            <img
              src={uploadedImage || "/placeholder.svg"}
              alt="Uploaded recycling"
              className="w-full h-64 object-cover rounded-xl"
            />

            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground">Analyzing...</h2>
                <p className="text-muted-foreground text-sm mt-1">Our AI is identifying the material</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4 text-sm text-muted-foreground">
                Scanning for plastic, paper, glass, metal, and organic materials
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Result */}
        {step === "result" && uploadedImage && topMaterial && (
          <div className="space-y-6">
            <img
              src={uploadedImage || "/placeholder.svg"}
              alt="Uploaded recycling"
              className="w-full h-64 object-cover rounded-xl"
            />

            <div className="space-y-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Great! We found:</h2>
              </div>

              {/* Top Material Result */}
              <Card className="p-6 border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-foreground">{topMaterial.material}</h3>
                  <Badge className="bg-green-600 text-white">+{topMaterial.points} XP</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Confidence</span>
                    <span className="font-semibold text-foreground">{Math.round(topMaterial.confidence * 100)}%</span>
                  </div>
                  <Progress value={topMaterial.confidence * 100} className="h-2" />
                </div>
              </Card>

              {/* Other Materials */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Other materials detected:</p>
                <div className="space-y-2">
                  {detectionResults.slice(1).map((result) => (
                    <div key={result.material} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${result.color}`} />
                        <span className="text-sm font-medium text-foreground">{result.material}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{Math.round(result.confidence * 100)}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setStep("upload")
                    setUploadedImage(null)
                    setDetectionResults([])
                  }}
                >
                  Retake
                </Button>
                <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleConfirm}>
                  Confirm & Submit
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
