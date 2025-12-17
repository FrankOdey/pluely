# Pluely User Guide

Welcome to **Pluely**, your privacy-first AI assistant and career toolkit. This guide will help you get started with the application and explore its powerful features.

## 🚀 Getting Started

### Prerequisites
-   **Node.js** (v18 or higher)
-   **Rust** (latest stable) - Required for the backend
-   **API Keys** (Google Gemini or OpenAI) - For AI features

### Installation
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/iamsrikanthnani/pluely.git
    cd pluely
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure AI Keys:**
    -   Create a file named `.env` in the `src-tauri` directory.
    -   Add your API keys:
        ```env
        GEMINI_API_KEY=your_gemini_key_here
        OPENAI_API_KEY=your_openai_key_here
        ```

### Running the Application
To start the full desktop application with the backend:
```bash
npm run tauri dev
```
*This command launches the Rust backend and the React frontend in a native window.*

To run only the frontend (web mode, some AI features may not work):
```bash
npm run dev
```

---

## 🏠 Entry Point & Navigation

When you launch Pluely, you will land on the **Copilot Dashboard** (or the main landing page depending on your configuration).

The **Main Navigation Sidebar** (on the left) gives you access to all major applications:
1.  **Dashboard:** Your central hub.
2.  **Job Agent:** Track and manage your job applications.
3.  **Resume Builder:** Create and export professional resumes.
4.  **Mock Interview:** Practice with an AI interviewer.
5.  **Settings:** Configure application preferences.

---

## 🌟 Main Features

### 1. Copilot (Meeting Assistant)
*The core feature of Pluely.*
-   **Access:** Click the **Chat/Copilot** icon in the sidebar.
-   **Usage:** Use this during meetings to get real-time AI assistance, transcription, and notes. It runs locally and privately.

### 2. Job Agent 💼
*Organize your job search.*
-   **Access:** Click the **Briefcase** icon in the sidebar.
-   **Features:**
    -   **Kanban/List View:** See all your applications at a glance.
    -   **Status Tracking:** Drag and drop or update status (Applied, Interviewing, Offer).
    -   **Details:** Click a card to view job descriptions and notes.

### 3. Resume Builder 📄
*Craft the perfect resume.*
-   **Access:** Click the **File Text** icon in the sidebar.
-   **Features:**
    -   **Split-Screen Editor:** Edit content on the left, preview design on the right.
    -   **Real-Time Preview:** See changes instantly.
    -   **PDF Export:** Click the **"Export PDF"** button to download your resume.

### 4. Mock Interview Simulator 🎤
*Practice makes perfect.*
-   **Access:** Click the **Video** icon in the sidebar.
-   **Features:**
    -   **AI Interviewer:** A realistic AI bot that asks behavioral and technical questions.
    -   **Voice Interaction:** Speak your answers naturally. The AI listens and responds with voice.
    -   **Real-Time Feedback:** The AI analyzes your answers and asks relevant follow-up questions.
    -   **Configuration:**
        -   Go to **Mock Interview Dashboard**.
        -   Click the **Settings (Gear)** icon.
        -   Select your preferred AI provider (**Gemini** or **OpenAI**).
        -   *Note: Ensure your keys are set in `src-tauri/.env`.*

---

## 🛠️ Troubleshooting

-   **AI Not Responding?**
    -   Check if `src-tauri/.env` exists and has valid keys.
    -   Restart the app (`npm run tauri dev`) to reload environment variables.
-   **Microphone Issues?**
    -   Ensure you have granted microphone permissions to the application.
    -   Check your system's default audio input device.

---

**Enjoy using Pluely!**
