# 📚 QA Creator

**AI-Powered Question & Answer Generator** — Upload PDFs or images, and let AI generate categorized questions and answers ready to export and share.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![OpenRouter](https://img.shields.io/badge/OpenRouter-Gemma--3--27b-fbbf24?logo=google)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **📄 PDF & Image Upload** — Drag-and-drop support for PDFs, PNGs, JPGs, and WebP files
- **🤖 AI-Powered Q&A Generation** — Uses Google Gemma 3 (via OpenRouter) for intelligent question generation
- **🔍 Image OCR** — Extracts text from images using Gemma 3 Vision
- **📊 Difficulty Categorization** — Questions sorted into Simple, Medium, Hard, and Diagram-Based
- **🎚️ Configurable Output** — Adjustable question count (1–50) with difficulty level selection
- **📥 PDF Export** — Professional formatted PDF download with categorized sections
- **📱 WhatsApp Sharing** — Share Q&A summaries directly via WhatsApp
- **🎨 Classic UI** — Clean, minimalist design with smooth micro-animations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + Custom CSS Design System |
| **AI Provider** | [OpenRouter (Gemma 3 27B)](https://openrouter.ai/) (Text + Vision) |
| **PDF Parsing** | [unpdf](https://www.npmjs.com/package/unpdf) |
| **PDF Export** | [jsPDF](https://github.com/parallax/jsPDF) + [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable) |
| **Language** | TypeScript |
| **Deployment** | [Netlify](https://netlify.com/) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- An [OpenRouter API key](https://openrouter.ai/keys)

### Installation

```bash
# Clone the repository
git clone https://github.com/git-user-az/qa-creator.git
cd qa-creator

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your OpenRouter API key

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENROUTER_API_KEY` | OpenRouter API key for Gemma 3 | ✅ Yes |

---

## 📖 Usage

1. **Upload** a PDF or image file using the drag-and-drop zone
2. **Configure** the number of questions (1–50) and difficulty levels
3. **Generate** — click the button and wait for AI processing
4. **Review** the categorized Q&A results with expandable answers
5. **Export** as a professionally formatted PDF or share via WhatsApp

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts & SEO
│   ├── page.tsx            # Main application page
│   ├── globals.css         # Design system & component styles
│   └── api/
│       ├── extract/route.ts    # PDF/image text extraction API
│       └── generate/route.ts   # AI Q&A generation API
├── components/
│   ├── Header.tsx          # App header & branding
│   ├── UploadZone.tsx      # Drag-and-drop file upload
│   ├── ControlPanel.tsx    # Range slider & difficulty selector
│   ├── ResultsGallery.tsx  # Filtered Q&A card grid
100: │   ├── QuestionCard.tsx    # Individual Q&A card
101: │   └── ExportBar.tsx       # PDF download & WhatsApp share
102: ├── lib/
103: │   ├── openai.ts           # OpenRouter client singleton
104: │   ├── pdf-parser.ts       # PDF text extraction
105: │   └── prompts.ts          # AI prompt templates
106: └── types/
107:     └── index.ts            # TypeScript interfaces
108: ```

---

## 📝 License

MIT — feel free to use this project for any purpose.
