Project Gacor 99

Merupakan sebuah web tools untuk trader ritel yang merangkum prospektus IPO jadi skor risiko dan komentar singkat berbasis AI.

## Tech Stack
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- UI: Tailwind CSS + Shadcn UI
- AI: Google Gemini
- Database: Supabase

## Cara Setup Project (Installation Guide)

1. **Prerequisites**
   Pastikan sudah terinstall:
   - Node.js (v18 atau lebih baru)
   - npm / yarn / pnpm

2. **Install Dependencies**
   Jalankan perintah berikut di terminal:
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   Duplicate file `.env.local` (atau buat baru) dan isi key berikut:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Jalankan Development Server**
   ```bash
   npm run dev
   ```
   Buka browser di: http://localhost:3000

## Struktur Folder
- `/src/app`: Pages & Routing
- `/src/components`: UI Components (Shadcn included)
- `/src/lib`: Utility functions & clients (Supabase, Gemini)
