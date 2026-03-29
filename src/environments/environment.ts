import { Config } from '../app/config';

export const environment = {
  production: false,
  geminiApiKey: Config.getGeminiApiKey()
};