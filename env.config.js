import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Access variables with process.env.VITE_API_KEY
export const config = {
  apiKey: process.env.VITE_API_KEY,
};

export default config;
