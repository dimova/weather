# Dotenv Setup Guide

## What was configured

Your weather project now has dotenv set up to load environment variables from a `.env` file.

## Files Created

1. **`.env`** - Your actual environment variables (do NOT commit to git)
   - Contains: `VITE_API_KEY=your_actual_api_key_here`

2. **`.env.example`** - Template for required variables (commit this to git)
   - Shows team members what variables they need to set up

3. **`.env.local`** - Local overrides for development (do NOT commit to git)

4. **`env.config.js`** - Configuration loader (optional utility file)

## How to Use

### 1. Add your API key to `.env`
```
VITE_API_KEY=sk-proj-your-actual-openai-key-here
```

### 2. Access in your code
```javascript
import dotenv from "dotenv"
dotenv.config()

const apiKey = process.env.VITE_API_KEY
```

### 3. Important for Git
Make sure `.env` is in your `.gitignore` to prevent leaking secrets:
```
# Add to .gitignore
.env
.env.local
.env.*.local
```

## Variable Naming Convention

For Vite projects, use `VITE_` prefix for client-side variables:
- `VITE_API_KEY` ✅
- `VITE_ENDPOINT` ✅
- `DATABASE_URL` (backend only)

This ensures variables are properly bundled with Vite.

## Next Steps

1. Replace `your_actual_api_key_here` in `.env` with your real OpenAI API key
2. Run `npm run dev` to start your development server
3. Share `.env.example` with teammates
4. Never commit `.env` files
