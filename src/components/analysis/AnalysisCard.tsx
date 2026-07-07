// src/components/analysis/AnalysisCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnalysisCondition } from "@/types/database"
import { UrgencyLevel } from "@/types/domain"
import EmergencyBanner from "./EmergencyBanner"
import DisclaimerNotice from "./DisclaimerNotice"

interface AnalysisCardProps {
  conditions: AnalysisCondition[]
  urgency: UrgencyLevel
  recommendation: string
  disclaimer: string
  analysisId?: string
  showFeedback?: boolean
  showShare?: boolean
}

export default function AnalysisCard({
  conditions,
  urgency,
  recommendation,
}: AnalysisCardProps) {
  // LOGIKA DARURAT (FR-06): Blokir tampilan normal, tampilkan EmergencyBanner
  if (urgency === "DARURAT") {
    return (
      <div className="space-y-4">
        <EmergencyBanner 
          conditions={conditions} 
          recommendation={recommendation} 
        />
        <DisclaimerNotice />
      </div>
    )
  }

  // TAMPILAN NORMAL (RINGAN / SEDANG)
  const getUrgencyColor = (level: UrgencyLevel) => {
    switch (level) {
      case "RINGAN": return "bg-green-100 text-green-800 border-green-200"
      case "SEDANG": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Hasil Analisis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Urgency Badge (FR-05) */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Tingkat Urgensi:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getUrgencyColor(urgency)}`}>
              {urgency === "RINGAN" ? "Ringan" : "Sedang — Perlu Perhatian"}
            </span>
          </div>

          {/* Conditions */}
          <div>
            <h3 className="font-semibold mb-2">Kemungkinan Kondisi:</h3>
            <ul className="space-y-2">
              {conditions.map((condition, index) => (
                <li key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium">{condition.name}</span>
                  <span className="text-sm text-gray-600">{condition.confidence}%</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendation (FR-07) */}
          <div>
            <h3 className="font-semibold mb-2">Rekomendasi:</h3>
            <p className="text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-100">
              {recommendation}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer Notice (FR-08) - Selalu tampil */}
      <DisclaimerNotice />
    </div>
  )
}