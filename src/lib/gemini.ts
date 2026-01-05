import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize the Gemini AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

// Model untuk analisis IPO (flash = cepat & murah)
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

export interface IPOAnalysisInput {
    ticker: string
    companyName: string
    sector?: string
    ipoPrice: number
    perValue?: number
    pbvValue?: number
    derValue?: number
    roeValue?: number
    prospektusUsage: string   // Penggunaan Dana
    prospektusRisk: string    // Faktor Risiko
}

export interface IPOAnalysisResult {
    riskScore: number         // 0-100
    riskCategory: 'LOW' | 'MEDIUM' | 'HIGH'
    aiComment: string         // Komentar singkat untuk user
    analysisRaw: {
        valuationAnalysis: string
        fundUsageAnalysis: string
        riskFactorAnalysis: string
        overallAssessment: string
    }
}

/**
 * Analyze IPO prospectus using Gemini AI
 * Returns risk score (0-100), category, and AI comment
 */
export async function analyzeIPO(input: IPOAnalysisInput): Promise<IPOAnalysisResult> {
    const prompt = buildAnalysisPrompt(input)

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    // Parse the structured response
    return parseAnalysisResponse(text, input)
}

function buildAnalysisPrompt(input: IPOAnalysisInput): string {
    return `Kamu adalah analis saham profesional Indonesia. Analisis prospektus IPO berikut dan berikan penilaian risiko.

## DATA IPO
- Ticker: ${input.ticker}
- Nama Perusahaan: ${input.companyName}
- Sektor: ${input.sector || 'Tidak diketahui'}
- Harga IPO: Rp ${input.ipoPrice.toLocaleString('id-ID')}
${input.perValue ? `- PER: ${input.perValue}x` : ''}
${input.pbvValue ? `- PBV: ${input.pbvValue}x` : ''}
${input.derValue ? `- DER: ${input.derValue}x` : ''}
${input.roeValue ? `- ROE: ${input.roeValue}%` : ''}

## PENGGUNAAN DANA (dari prospektus)
${input.prospektusUsage}

## FAKTOR RISIKO (dari prospektus)
${input.prospektusRisk}

---

## INSTRUKSI ANALISIS

Berikan analisis dalam format JSON berikut (HANYA JSON, tanpa markdown code block):

{
  "riskScore": <angka 0-100, semakin tinggi semakin berisiko>,
  "riskCategory": "<LOW|MEDIUM|HIGH>",
  "aiComment": "<komentar singkat 2-3 kalimat dalam bahasa Indonesia yang tajam dan mudah dipahami trader ritel>",
  "analysis": {
    "valuationAnalysis": "<analisis valuasi: apakah PER/PBV wajar dibanding sektor?>",
    "fundUsageAnalysis": "<analisis penggunaan dana: apakah jelas dan produktif?>",
    "riskFactorAnalysis": "<analisis risiko utama yang perlu diwaspadai>",
    "overallAssessment": "<kesimpulan keseluruhan 1-2 kalimat>"
  }
}

PANDUAN SKOR RISIKO:
- 0-30: LOW (hijau) - Valuasi wajar, dana produktif, risiko terkelola
- 31-60: MEDIUM (kuning) - Ada beberapa concern, perlu pertimbangan
- 61-100: HIGH (merah) - Valuasi mahal, penggunaan dana tidak jelas, atau red flag serius

Fokus pada hal yang PENTING untuk trader ritel. Gunakan bahasa yang TEGAS dan JELAS.`
}

function parseAnalysisResponse(text: string, input: IPOAnalysisInput): IPOAnalysisResult {
    try {
        // Clean the response (remove markdown code blocks if any)
        let cleanText = text.trim()
        if (cleanText.startsWith('```json')) {
            cleanText = cleanText.slice(7)
        }
        if (cleanText.startsWith('```')) {
            cleanText = cleanText.slice(3)
        }
        if (cleanText.endsWith('```')) {
            cleanText = cleanText.slice(0, -3)
        }
        cleanText = cleanText.trim()

        const parsed = JSON.parse(cleanText)

        // Validate and normalize the response
        const riskScore = Math.min(100, Math.max(0, Number(parsed.riskScore) || 50))

        let riskCategory: 'LOW' | 'MEDIUM' | 'HIGH'
        if (riskScore <= 30) {
            riskCategory = 'LOW'
        } else if (riskScore <= 60) {
            riskCategory = 'MEDIUM'
        } else {
            riskCategory = 'HIGH'
        }

        return {
            riskScore,
            riskCategory,
            aiComment: parsed.aiComment || `Saham ${input.ticker} memerlukan analisis lebih lanjut.`,
            analysisRaw: {
                valuationAnalysis: parsed.analysis?.valuationAnalysis || '',
                fundUsageAnalysis: parsed.analysis?.fundUsageAnalysis || '',
                riskFactorAnalysis: parsed.analysis?.riskFactorAnalysis || '',
                overallAssessment: parsed.analysis?.overallAssessment || '',
            }
        }
    } catch (error) {
        console.error('Failed to parse Gemini response:', error)
        console.error('Raw response:', text)

        // Return a safe default if parsing fails
        return {
            riskScore: 50,
            riskCategory: 'MEDIUM',
            aiComment: `Analisis ${input.ticker} tidak dapat diproses. Silakan review manual.`,
            analysisRaw: {
                valuationAnalysis: 'Parsing error',
                fundUsageAnalysis: 'Parsing error',
                riskFactorAnalysis: 'Parsing error',
                overallAssessment: text.slice(0, 500), // Keep first 500 chars for debugging
            }
        }
    }
}

export { model, genAI }
