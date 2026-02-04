# HackathonKit AI 🚀

Turn your plain English ideas into production-ready MVPs in minutes. Built for hackers, students, and rapid prototypers.

## 🌟 Features

- **AI-Powered MVP Generation**: Describe your idea, and generates a professional name and description.
- **Internal MVP Previews**: Instantly see a functional-looking UI mockup of your project.
- **Authentication Built-in**: Ready-to-use login and signup flows powered by Supabase.
- **Database Schemas**: Automatically generated PostgreSQL schemas based on your app's requirements.
- **Premium Design**: Sleek, dark-themed dashboard with a modern aesthetic.

## 🏗️ Architecture

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **State/Auth**: [Supabase Auth](https://supabase.com/auth)

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **AI Model**: [Google Gemini 1.5 Flash](https://ai.google.dev/)
- **Database**: [Supabase PostgreSQL](https://supabase.com/database)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- Supabase account
- Google Gemini API key

### Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/Pradeep20056/Hackit.git
   cd Hackit
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\\Scripts\\activate
   pip install -r requirements.txt
   # Create .env and add your variables
   uvicorn app.main:app --reload
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   # Create .env.local and add your variables
   npm run dev
   ```

## 🛠️ Roadmap

- [x] Core Authentication Page
- [x] AI Project Generation Integration
- [x] Dynamic Dashboard with Real Data
- [x] Internal MVP Preview Engine
- [ ] Direct GitHub Repository Export
- [ ] Managed Vercel/Netlify Deployment
- [ ] Collaborative Team Workspaces

## 📄 License

MIT © [HackathonKit](https://github.com/Pradeep20056/Hackit)
