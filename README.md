# Startup Compass

## AI-Powered Startup Idea Validator

Startup Compass validates startup ideas using a multi-agent AI system. It analyzes market potential, risks, and financial viability to provide a comprehensive business report.

### Features

- **Multi-Agent Analysis**: 
  - **Agent A (Market)**: Analyzes demand, saturation, and competitors.
  - **Agent B (Critic)**: Identifies critical risks and pivot strategies.
  - **Agent C (Finance)**: Evaluates funding needs and ROI potential.
- **Professional PDF Reports**: Generates a detailed 2-page A4 report.
- **Validation History**: Tracks past ideas and scores.
- **OpenRouter Integration**: Supports flexible AI models (default: `arcee-ai/trinity-large-preview:free`).

### Getting Started

1. **Clone the repository**:
   ```sh
   git clone <YOUR_GIT_URL>
   cd startup-compass
   ```

2. **Install dependecies**:
   ```sh
   npm install
   ```

3. **Configure Environment**:
   Create a `.env` file in the root directory:
   ```env
   VITE_OPENROUTER_API_KEY=your_key_here
   VITE_SERPER_API_KEY=your_key_here (optional)
   ```

4. **Run the development server**:
   ```sh
   npm run dev
   ```

5. **Open**: `http://localhost:8082` (or port shown in terminal).

### Technologies

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **AI Integration**: OpenRouter API (via local proxy)
- **PDF Generation**: html2canvas + jsPDF

Original project based on vite-react-shadcn-ts template.
