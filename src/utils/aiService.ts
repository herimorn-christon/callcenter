import * as tf from '@tensorflow/tfjs';

// Interface for sentiment analysis result
interface SentimentResult {
  score: number;  // Range from -1 (negative) to 1 (positive)
  label: string;  // 'negative', 'neutral', 'positive'
  confidence: number;  // 0-1 confidence score
}

// Interface for call volume prediction
interface CallVolumePrediction {
  predictedVolume: number;
  confidenceInterval: [number, number];
  confidenceScore: number;
}

class AIService {
  private sentimentModel: tf.LayersModel | null = null;
  private callVolumeModel: tf.LayersModel | null = null;
  private isInitialized: boolean = false;

  // Initialize models
  async initialize(): Promise<boolean> {
    try {
      // In a real application, we would load pre-trained models
      // For this demo, we'll mock the models
      console.log('Initializing AI models...');
      
      // Mock model loading with a delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.isInitialized = true;
      console.log('AI models initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize AI models:', error);
      return false;
    }
  }

  // Analyze sentiment in text
  async analyzeSentiment(text: string): Promise<SentimentResult> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // In a real app, this would use the loaded sentiment model
    // For this demo, we'll generate a mock sentiment score
    
    // Naive rule-based sentiment analysis
    const positiveWords = ['great', 'excellent', 'good', 'happy', 'satisfied', 'thank', 'thanks', 'appreciate'];
    const negativeWords = ['bad', 'terrible', 'poor', 'unhappy', 'dissatisfied', 'problem', 'issue', 'complaint'];
    
    const lowerText = text.toLowerCase();
    
    let score = 0;
    
    // Count positive and negative words
    positiveWords.forEach(word => {
      if (lowerText.includes(word)) score += 0.2;
    });
    
    negativeWords.forEach(word => {
      if (lowerText.includes(word)) score -= 0.2;
    });
    
    // Clamp score between -1 and 1
    score = Math.max(-1, Math.min(1, score));
    
    // Generate label based on score
    let label = 'neutral';
    if (score > 0.3) label = 'positive';
    if (score < -0.3) label = 'negative';
    
    // Mock confidence (higher near extremes, lower near neutral)
    const confidence = 0.5 + Math.abs(score) * 0.4;
    
    return {
      score,
      label,
      confidence
    };
  }

  // Predict call volume
  async predictCallVolume(historicalData: number[], date: Date): Promise<CallVolumePrediction> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // In a real app, this would use the loaded call volume prediction model
    // For this demo, we'll generate a mock prediction
    
    // Calculate average of historical data
    const avg = historicalData.reduce((sum, val) => sum + val, 0) / historicalData.length;
    
    // Day of week factor (weekends tend to have lower call volumes)
    const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const dayFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.7 : 1.0;
    
    // Random variation
    const randomFactor = 0.9 + Math.random() * 0.2; // 0.9-1.1
    
    // Predicted volume
    const predictedVolume = Math.round(avg * dayFactor * randomFactor);
    
    // Confidence interval (±10%)
    const margin = Math.round(predictedVolume * 0.1);
    const confidenceInterval: [number, number] = [predictedVolume - margin, predictedVolume + margin];
    
    return {
      predictedVolume,
      confidenceInterval,
      confidenceScore: 0.85 + (Math.random() * 0.1) // 0.85-0.95
    };
  }

  // Topic detection in call transcripts
  async detectTopics(transcript: string): Promise<string[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // In a real app, this would use NLP techniques
    // For this demo, we'll use a simple keyword-based approach
    
    const topicKeywords: Record<string, string[]> = {
      'Billing Issue': ['bill', 'invoice', 'charge', 'payment', 'credit', 'refund'],
      'Technical Problem': ['error', 'issue', 'problem', 'broken', 'doesn\'t work', 'fix'],
      'Account Management': ['account', 'password', 'login', 'sign in', 'profile', 'settings'],
      'Product Inquiry': ['product', 'service', 'plan', 'package', 'offering', 'feature'],
      'Complaint': ['unhappy', 'dissatisfied', 'disappointed', 'complaint', 'supervisor', 'manager']
    };
    
    const detectedTopics: string[] = [];
    const lowerTranscript = transcript.toLowerCase();
    
    // Check for each topic's keywords in the transcript
    Object.entries(topicKeywords).forEach(([topic, keywords]) => {
      const hasKeyword = keywords.some(keyword => lowerTranscript.includes(keyword));
      if (hasKeyword) detectedTopics.push(topic);
    });
    
    return detectedTopics;
  }
}

// Create a singleton instance
let instance: AIService | null = null;

export const getAIService = (): AIService => {
  if (!instance) {
    instance = new AIService();
  }
  
  return instance;
};

export default AIService;