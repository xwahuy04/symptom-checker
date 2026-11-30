// src/app/api/analyze/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { AnalyzeRequest, AnalyzeResponse, ApiError } from "@/types/api";
import { getAiClient } from "@/lib/ai/client";
import { SYSTEM_PROMPT, buildUserMessage } from "@/lib/ai/promptBuilder";
import { parseSafeAnalysisResponse } from "@/lib/ai/parser";


export const runtime = "edge";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const limit = rateLimitMap.get(userId);

  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(userId, { count: 1, resetTime: now + 60000 });
    return true;
  }

  if (limit.count >= 10) {
    return false;
  }

  limit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // 1. Verifikasi autentikasi
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json<ApiError>(
        { error: "Anda harus login terlebih dahulu", code: "AUTH_REQUIRED" },
        { status: 401 }
      );
    }

    // 2. Rate Limiting
    if (!checkRateLimit(user.id)) {
      return NextResponse.json<ApiError>(
        { error: "Terlalu banyak permintaan. Silakan tunggu 1 menit.", code: "RATE_LIMIT_EXCEEDED" },
        { status: 429 }
      );
    }

    // 3. Parse & Validasi Input
    const body: AnalyzeRequest = await request.json();
    const { symptom_text } = body;

    if (!symptom_text || typeof symptom_text !== "string") {
      return NextResponse.json<ApiError>(
        { error: "Gejala tidak boleh kosong", code: "INVALID_INPUT" },
        { status: 400 }
      );
    }

    const trimmedText = symptom_text.trim();
    if (trimmedText.length < 10 || trimmedText.length > 1000) {
      return NextResponse.json<ApiError>(
        { error: "Gejala harus antara 10-1000 karakter", code: "INVALID_INPUT" },
        { status: 400 }
      );
    }

    // 4. Ambil Profil User
    const { data: profile } = await supabase
      .from("profiles")
      .select("usia, jenis_kelamin")
      .eq("user_id", user.id)
      .single();

    if (!profile) {
      return NextResponse.json<ApiError>(
        { error: "Profil tidak ditemukan", code: "PROFILE_NOT_FOUND" },
        { status: 400 }
      );
    }

    // 5. Panggil AI (9Router)
    console.log("🤖 Calling 9Router with model:", process.env.AI_MODEL);

    const completion = await getAiClient().chat.completions.create({
      model: process.env.AI_MODEL!,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserMessage({
          symptomText: trimmedText,
          usia: profile.usia,
          jenisKelamin: profile.jenis_kelamin,
        })},
      ],
      // HAPUS response_format (Gemini tidak support)
      temperature: 0.3,
      max_tokens: 2048, // NAIKKAN dari 512 ke 1024
      stop: ["```"], // Stop sebelum markdown closing
    });

    const rawContent = completion.choices[0].message.content || "";

    // DEBUG: Log raw response
    console.log("📥 Raw AI Response:", rawContent);
    console.log("📊 Response metadata:", {
      model: completion.model,
      usage: completion.usage,
      finish_reason: completion.choices[0].finish_reason,
    });

    const analysisResult = parseSafeAnalysisResponse(rawContent);

    // 6. Handle Parse Error
    if (!analysisResult) {
      console.error("❌ Failed to parse AI response");
      console.error("Raw content was:", rawContent);

      return NextResponse.json<ApiError>(
        {
          error: "Maaf, AI tidak dapat memproses gejala Anda saat ini. Coba deskripsikan lebih spesifik.",
          code: "AI_PARSE_ERROR",
          details: { rawResponse: rawContent.substring(0, 200) } // First 200 chars for debug
        },
        { status: 422 }
      );
    }

    // 7. Simpan ke Database
    await supabase.from("analysis_results").insert({
      user_id: user.id,
      symptom_text: trimmedText,
      conditions: analysisResult.conditions,
      urgency: analysisResult.urgency,
      recommendation: analysisResult.recommendation,
      disclaimer_shown: true,
    });

    // 8. Return Response
    return NextResponse.json(analysisResult, { status: 200 });

  } catch (error) {
    console.error("💥 Analyze API error:", error);
    return NextResponse.json<ApiError>(
      { error: "Terjadi kesalahan pada server. Silakan coba lagi.", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
