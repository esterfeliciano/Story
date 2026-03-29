/**
 * Configuration provider
 * Loads environment variables safely
 */
export class Config {
  static getGeminiApiKey(): string {
    // In development, use process.env (loaded by dotenv via npm scripts)
    // In production, this should be provided by the backend or build process
    const apiKey = process.env['GEMINI_API_KEY'] || '';
    
    if (!apiKey && !process.env['NODE_ENV']?.includes('production')) {
      console.warn('⚠️  GEMINI_API_KEY is not configured. Please add it to .env file');
    }
    
    return apiKey;
  }
}
