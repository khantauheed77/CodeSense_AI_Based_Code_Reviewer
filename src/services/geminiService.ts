import { GoogleGenerativeAI } from '@google/generative-ai';

// Load and validate API key with type checking
const API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY as string | undefined;

// Validate API key before using
function validateApiKey(): string | null {
  if (!API_KEY || API_KEY === 'your_gemini_api_key_here') {
    return null;
  }

  if (typeof API_KEY !== 'string' || API_KEY.trim() === '') {
    return null;
  }

  return API_KEY;
}

// Initialize Google AI with validated key
const validatedKey = validateApiKey();
const genAI = validatedKey ? new GoogleGenerativeAI(validatedKey) : null;

export interface CodeIssue {
  type: 'error' | 'warning' | 'suggestion' | 'performance';
  line: number;
  message: string;
  severity: 'high' | 'medium' | 'low';
  suggestion?: string;
}

export class GeminiCodeAnalyzer {
  private MODEL_NAME = "gemini-2.5-flash";
  private FALLBACK_MODEL = "gemini-1.5-pro-latest";
  
  private model = genAI ? genAI.getGenerativeModel({ 
    model: this.MODEL_NAME,
    generationConfig: {
      temperature: 0.7,
      topP: 0.8,
      maxOutputTokens: 2048,
    }
  }) : null;

  // Test function to verify API key
  async testConnection(): Promise<boolean> {
    if (!this.model) {
      console.warn('No API key configured for Gemini');
      return false;
    }
    
    try {
      console.log('Testing connection with model:', this.MODEL_NAME);
      const result = await this.model.generateContent("Test connection");
      const response = await result.response;
      const text = response.text();
      
      console.log('Connection test response:', text.substring(0, 50));
      return text.length > 0;
    } catch (error) {
      console.error('API Test Failed:', {
        error: error instanceof Error ? error.message : String(error),
        model: this.MODEL_NAME
      });
      
      // Try fallback model if main model fails
      if (this.MODEL_NAME !== this.FALLBACK_MODEL && genAI) {
        console.log('Attempting fallback to', this.FALLBACK_MODEL);
        this.MODEL_NAME = this.FALLBACK_MODEL;
        this.model = genAI.getGenerativeModel({ model: this.MODEL_NAME });
        return this.testConnection();
      }
      
      throw new Error(`Failed to connect to Gemini API: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async analyzeCode(code: string, language: string): Promise<CodeIssue[]> {
    // Debug: Check API key availability
    if (!this.model || !API_KEY) {
      console.warn('No API key available');
      return [{
        type: 'warning',
        line: 1,
        message: 'Gemini API key not configured. Add VITE_GEMINI_API_KEY to your .env file.',
        severity: 'medium',
        suggestion: 'Get your API key from Google AI Studio and add it to .env file'
      }];
    }

    const prompt = `
    Analyze this ${language} code and find issues, improvements, and suggestions.
    Return ONLY a JSON array with this exact format:
    [
      {
        "type": "error|warning|suggestion|performance",
        "line": 1,
        "message": "Description of the issue",
        "severity": "high|medium|low",
        "suggestion": "How to fix it"
      }
    ]
    
    Rules:
    - Find real issues like syntax errors, logic problems, performance issues
    - Line numbers should be actual line numbers from the code
    - Messages should be helpful and educational
    - Maximum 8 issues
    - Focus on teaching good coding practices
    - Be constructive and helpful in tone
    
    Code to analyze:
    ${code}
    `;

    try {
      console.log('Sending request to Gemini API...');
      console.log('Using model:', this.MODEL_NAME);
      console.log('Code length:', code.length);
      
      const result = await this.model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      console.log('Gemini response received:', text.substring(0, 200) + '...');
      
      // Extract JSON from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        return Array.isArray(analysis) ? analysis : [];
      }
      
      // Fallback if JSON parsing fails
      return [{
        type: 'suggestion',
        line: 1,
        message: 'Code analysis completed. Consider reviewing your code structure.',
        severity: 'low',
        suggestion: 'Add comments to improve code readability.'
      }];
      
    } catch (error) {
      console.error('Gemini Analysis Error:', error);
      
      // Detailed error handling
      let errorMessage = 'Unknown error occurred';
      let suggestion = 'Please try again';
      
      if (error instanceof Error) {
        errorMessage = error.message;
        
        if (errorMessage.includes('API_KEY_INVALID')) {
          suggestion = 'Please check your API key is correct and has not expired';
        } else if (errorMessage.includes('PERMISSION_DENIED')) {
          suggestion = 'Your API key does not have permission to use this model';
        } else if (errorMessage.includes('QUOTA_EXCEEDED')) {
          suggestion = 'API quota exceeded. Please check your billing or try later';
        } else if (errorMessage.includes('MODEL_NOT_FOUND')) {
          suggestion = 'The specified model is not available. Try using gemini-1.5-flash instead';
        }
      }
      
      // Return detailed error analysis
      return [{
        type: 'error',
        line: 1,
        message: `Gemini API Error: ${errorMessage}`,
        severity: 'high',
        suggestion: suggestion
      }];
    }
  }
}

export const geminiAnalyzer = new GeminiCodeAnalyzer();
