// src/components/analysis/DisclaimerNotice.tsx
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

export default function DisclaimerNotice() {
  return (
    <Alert className="border-orange-200 bg-orange-50">
      <AlertTriangle className="h-4 w-4 text-orange-600" />
      <AlertDescription className="text-orange-800 text-sm">
        <strong>Disclaimer Medis:</strong> Hasil ini hanyalah alat bantu awal, bukan diagnosis resmi dokter. 
        Aplikasi ini tidak menggantikan konsultasi medis profesional. Segera hubungi dokter atau fasilitas kesehatan terdekat untuk verifikasi dan penanganan lebih lanjut.
      </AlertDescription>
    </Alert>
  )
}