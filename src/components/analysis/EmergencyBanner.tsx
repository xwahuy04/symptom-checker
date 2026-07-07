"use client"

import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Phone, MapPin } from "lucide-react"
import { AnalysisCondition } from "@/types/database"

interface EmergencyBannerProps {
  conditions: AnalysisCondition[]
  recommendation: string
}

export default function EmergencyBanner({ conditions, recommendation }: EmergencyBannerProps) {
  return (
    <div className="rounded-lg border-2 border-red-500 bg-red-50 overflow-hidden shadow-lg animate-in fade-in slide-in-from-top-2 duration-300">
      {/* Header Merah Darurat */}
      <div className="bg-red-600 text-white px-6 py-4 flex items-center gap-3">
        <AlertTriangle className="h-8 w-8 animate-pulse" />
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wide">
            ⚠️ DARURAT — Segera Bertindak!
          </h2>
          <p className="text-red-100 text-sm">
            Gejala Anda mengindikasikan kondisi yang membutuhkan penanganan medis segera.
          </p>
        </div>
      </div>

      <CardContent className="p-6 space-y-6">
        {/* Tombol Aksi Cepat (Zero extra step - SRS FR-06) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            asChild
            variant="destructive"
            size="lg"
            className="w-full text-lg h-14"
          >
            <a href="tel:119" className="flex items-center justify-center gap-2">
              <Phone className="h-5 w-5" />
              Hubungi 119 (Ambulans)
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full text-lg h-14 border-red-500 text-red-600 hover:bg-red-50"
          >
            <a
              href="https://www.google.com/maps/search/IGD+rumah+sakit+terdekat"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <MapPin className="h-5 w-5" />
              Cari IGD Terdekat
            </a>
          </Button>
        </div>

        {/* Rekomendasi Darurat (FR-07) */}
        <div className="bg-white p-4 rounded-lg border border-red-200">
          <h3 className="font-bold text-red-800 mb-2">Rekomendasi Segera:</h3>
          <p className="text-gray-800">{recommendation}</p>
        </div>

        {/* Kondisi yang Terdeteksi */}
        <div>
          <h3 className="font-bold text-gray-800 mb-2">Kemungkinan Kondisi Kritis:</h3>
          <ul className="space-y-2">
            {conditions.map((condition, index) => (
              <li key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-red-100">
                <span className="font-medium text-gray-900">{condition.name}</span>
                <span className="text-sm font-bold text-red-600">{condition.confidence}%</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </div>
  )
}