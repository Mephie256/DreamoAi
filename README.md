# 🌙 Dreamo AI - Dream Interpretation Assistant

> *Unlock the mysteries of your dreams with AI-powered interpretation*

**Designed By Denis Ezekiel**

Dreamo AI is an intelligent dream interpretation assistant that helps you explore and understand the meanings behind your dreams. Using advanced AI technology, it analyzes dream symbols, emotions, and themes to provide insightful interpretations and guidance for self-reflection.

## ✨ Features

- 🧠 **AI-Powered Dream Analysis** - Advanced interpretation using OpenRouter's DeepSeek model
- 💬 **ChatGPT-like Interface** - Natural conversation flow with specialized dream focus
- 🎨 **Beautiful UI** - Modern, responsive design with animated backgrounds
- ⚡ **Smart Detection** - Automatically distinguishes between dream descriptions and general questions
- 🔄 **Typewriter Effect** - Engaging response animation for better user experience
- 📱 **Mobile Responsive** - Optimized for all device sizes
- 🌓 **Empathetic Approach** - Presents interpretations as possibilities, not definitive answers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenRouter API key (get one at [openrouter.ai](https://openrouter.ai))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dreamo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   SITE_URL=http://localhost:3000
   SITE_NAME=Dreamo AI
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to start using Dreamo AI!

## 🎯 How to Use

### For Dream Interpretation
Simply describe your dream in detail:
- *"I had a dream where I was flying over a city..."*
- *"Last night I dreamt about being chased by..."*
- *"I keep having this recurring dream where..."*

### For General Questions
Ask anything about the app or dream interpretation:
- *"Who are you?"*
- *"How do you interpret dreams?"*
- *"What does it mean when..."*

## 🛠 Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **UI Components:** Custom components with Framer Motion animations
- **AI Integration:** OpenRouter API with DeepSeek model
- **Styling:** Tailwind CSS with custom animations
- **Icons:** Lucide React
- **Deployment:** Optimized for Vercel

## 📁 Project Structure

```
dreamo/
├── app/
│   ├── _components/
│   │   └── Ai_Input.jsx          # Chat input component
│   ├── api/
│   │   └── interpret-dream/
│   │       └── route.js           # Dream interpretation API
│   ├── globals.css                # Global styles
│   ├── layout.js                  # Root layout
│   └── page.js                    # Main chat interface
├── components/ui/
│   └── textarea.jsx               # UI textarea component
├── lib/
│   └── utils.js                   # Utility functions
├── .env.local                     # Environment variables
├── tailwind.config.js             # Tailwind configuration
└── next.config.mjs                # Next.js configuration
```

## 🎨 Key Features Explained

### Smart Message Detection
The app automatically detects whether you're:
- Describing a dream (triggers AI interpretation)
- Asking a general question (responds with built-in answers)

### Response Timing
- **General questions:** 0.8-1.5 seconds (quick responses)
- **Dream interpretation:** 2-4 seconds (realistic AI processing time)

### Dream Analysis Process
1. **Symbol Exploration** - Identifies key symbols and meanings
2. **Emotional Insights** - Analyzes feelings and emotions
3. **Personal Connections** - Links dreams to waking life
4. **Reflection Questions** - Provides questions for deeper understanding

## 🌐 API Integration

The app uses OpenRouter's API with the DeepSeek model for dream interpretation:

- **Model:** `deepseek/deepseek-r1:free`
- **Endpoint:** `https://openrouter.ai/api/v1/chat/completions`
- **Features:** Specialized prompting for empathetic dream interpretation

## 🎯 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Google Cloud Platform

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | Yes |
| `SITE_URL` | Your site URL for API headers | No |
| `SITE_NAME` | Your site name for API headers | No |

### Customization

- **Colors:** Modify `tailwind.config.js` for theme changes
- **Animations:** Adjust Framer Motion settings in components
- **AI Responses:** Update prompts in `/api/interpret-dream/route.js`
- **UI Text:** Modify welcome messages and placeholders

## 📝 License

This project is created by Denis Ezekiel. Feel free to use and modify for personal projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## 📞 Support

If you encounter any issues or have questions, please create an issue in the repository.

---

**Built with ❤️ by Denis Ezekiel** | *Dreamo AI - Where dreams meet understanding*
