// src/lib/ai/parser.ts
import { AnalyzeResponse } from "@/types/api";

export function parseSafeAnalysisResponse(raw: string): AnalyzeResponse | null {
  try {
    console.log("🔍 Raw input to parser:", raw.substring(0, 100) + "...");

    // Step 1: Bersihkan markdown
    let cleanJson = raw
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/gi, "")
      .replace(/```/g, "")
      .trim();

    // Step 2: Extract JSON object
    const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      cleanJson = jsonMatch[0];
    }

    // Step 3: Jika JSON terpotong (karena max_tokens), coba perbaiki
    // Cek apakah JSON tidak selesai (tidak ada closing brace)
    if (!cleanJson.endsWith("}")) {
      console.warn("⚠️ JSON terpotong, mencoba memperbaiki...");

      // Tambahkan closing braces yang mungkin hilang
      const openBraces = (cleanJson.match(/\{/g) || []).length;
      const closeBraces = (cleanJson.match(/\}/g) || []).length;
      const missingBraces = openBraces - closeBraces;

      // Tambahkan closing braces dan brackets yang hilang
      cleanJson += "}".repeat(missingBraces);

      // Hapus trailing comma yang mungkin menyebabkan error
      cleanJson = cleanJson.replace(/,\s*}/g, "}");
      cleanJson = cleanJson.replace(/,\s*]/g, "]");
    }

    console.log("🧹 Cleaned JSON:", cleanJson.substring(0, 200) + "...");

    // Step 4: Parse JSON
    const parsed = JSON.parse(cleanJson);

    // Step 5: Validasi field wajib
    if (!Array.isArray(parsed.conditions)) {
      console.error("❌ Missing or invalid 'conditions' array");
      return null;
    }

    if (!parsed.urgency || !["RINGAN", "SEDANG", "DARURAT"].includes(parsed.urgency)) {
      console.error("❌ Missing or invalid 'urgency':", parsed.urgency);
      return null;
    }

    if (!parsed.recommendation || typeof parsed.recommendation !== "string") {
      console.error("❌ Missing or invalid 'recommendation'");
      return null;
    }

    // Step 6: Validasi conditions structure
    for (const condition of parsed.conditions) {
      if (!condition.name || typeof condition.confidence !== "number") {
        console.error("❌ Invalid condition structure:", condition);
        return null;
      }
    }

    // Step 7: Fallback disclaimer
    if (!parsed.disclaimer) {
      parsed.disclaimer = "Hasil ini hanyalah alat bantu awal, bukan diagnosis resmi dokter.";
    }

    console.log("✅ Parsed successfully:", parsed);
    return parsed as AnalyzeResponse;
  } catch (error) {
    console.error("❌ JSON parse error:", error);
    console.error("Raw content that failed:", raw);
    return null;
  }
}
