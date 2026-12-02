# Weather App with OpenAI

A chat-based weather application built with Vite and OpenAI's GPT-4o-mini model. Ask the bot about the weather in any location!

## 🚀 Live Demo

**[Visit the live app](https://dimova.github.io/weather/)**

## ✨ Features

- 🤖 AI-powered chat interface using OpenAI GPT-4o-mini
- 🌦️ Real-time weather data fetching
- 🎯 Tool calling for weather API integration
- 💻 Built with Vite for fast development
- 🔐 Secure environment variable configuration with dotenv

## 🛠️ Setup

### Prerequisites
- Node.js 18+
- npm
- OpenAI API key

### Installation

1. Clone the repository
```bash
git clone https://github.com/dimova/weather.git
cd weather
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file based on `.env.example`
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`
```
VITE_API_KEY=your_actual_openai_api_key_here
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

## 🌐 GitHub Pages Deployment

This project is automatically deployed to GitHub Pages on every push to the `master` branch using GitHub Actions.

The deployment workflow:
1. Installs dependencies
2. Builds the production bundle
3. Deploys to GitHub Pages at `https://dimova.github.io/weather/`

### Secrets

The following GitHub Secret is required for deployment:
- `VITE_API_KEY` - Your OpenAI API key (securely stored in GitHub Secrets)

## 📁 Project Structure

- `index.js` - Main application logic and OpenAI integration
- `dom.js` - DOM rendering utilities
- `tools.js` - Weather API tools for the AI agent
- `index.html` - HTML structure
- `index.css` - Styling
- `vite.config.js` - Vite configuration
- `.github/workflows/deploy.yml` - GitHub Actions deployment workflow

## 🔒 Security

- API keys are stored in `.env` (not committed to git)
- `.env.example` shows required variables
- Secrets are securely managed via GitHub Secrets for CI/CD
- `.gitignore` prevents accidental commits of sensitive files

## 📝 Usage

1. Type a weather-related question (e.g., "What's the weather in London?")
2. The AI agent will use the weather tools to fetch real-time data
3. The bot responds with an engaging, conversational answer

## 🚀 Built With

- [Vite](https://vitejs.dev/) - Frontend build tool
- [OpenAI API](https://openai.com/api/) - AI model and function calling
- [OpenWeatherMap](https://openweathermap.org/) - Weather data
- [GitHub Actions](https://github.com/features/actions) - CI/CD and deployment

## 📄 License

MIT
