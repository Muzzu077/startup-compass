# Startup Compass 🧭

**Startup Compass** is an advanced, AI-powered investor-grade startup validation framework. Startups and founders can input raw startup ideas, and the framework utilizes a multi-agent AI architecture to stress-test the concept from three distinct perspectives: Market Intelligence, Risk & Failure Analysis, and Financial Feasibility.

![Startup Compass Cover](https://github.com/user-attachments/assets/demo-image-placeholder) <!-- Optional: Add a screenshot here later -->

## 🌟 Core Features

- **Multi-Agent AI Analysis**: 
  - **Agent A (Market Analyst)**: Evaluates demand, saturation, target demographics, competitors, and industry trends based on real-world data.
  - **Agent B (Brutal Critic)**: Identifies critical points of failure, explicit red flags, legal barriers, and tech execution hurdles.
  - **Agent C (Financial Analyst)**: Analyzes the revenue model, break-even complexity, specific cost drivers, and ROI upside.
- **Interactive Chat Memory**: Don't agree with an Agent's assessment? You can directly chat with any of the Agents on the dashboard to dispute metrics or add new context. The AI will revise its report and instantly recalculate your score.
- **Investor-Grade PDF Dossiers**: With one click, generate a highly structured, meticulously formatted **5-page PDF Dossier** built on strict typography and Monospace components. Includes watermarked branding.
- **Validation Scorecard**: An immediate visual dashboard highlighting the startup's critical "Green Lights" and "Red Flags" before reviewing the deep metrics.
- **Supabase Authentication**: Secure Email/Password and Passwordless Magic Link authentication.
- **Cloud History Persistence**: All of your generated startup ideas, scores, and deep metadata are safely persisted to a PostgreSQL Supabase backend, synced to your account. 

## 🛠️ Technology Stack

- **Frontend**: React (Vite), TypeScript, Tailwind CSS, Framer Motion, Recharts
- **Backend / Database**: Supabase (PostgreSQL), Row Level Security (RLS)
- **AI Integration**: OpenRouter API (`nvidia/nemotron-3-ultra-550b-a55b:free` primary model with automatic free-tier fallbacks) with complex JSON-enforced output schemas.
- **PDF Engine**: `html2canvas` and `jsPDF` for client-side multi-page rendering.

## 🚀 Getting Started

### Prerequisites
You will need a **Supabase** account and an **OpenRouter** API key.

### 1. Clone the repository
```sh
git clone https://github.com/Muzzu077/startup-compass.git
cd startup-compass
```

### 2. Install dependencies
```sh
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory and add your credentials:
```env
# AI Provider
VITE_OPENROUTER_API_KEY=your_openrouter_api_key

# Supabase Auth & Database
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup (Supabase)
Navigate to your Supabase SQL editor and run the schema provided in `supa-schema.sql` to generate the exact database tables and RLS policies required for `ValidationHistory`.

### 5. Run the Application
```sh
npm run dev
```
Open `http://localhost:8080` to launch the platform.

## 📝 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
