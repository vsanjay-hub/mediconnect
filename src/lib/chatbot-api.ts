// Chatbot API service
import OpenAI from 'openai';

// Configuration for OpenAI or Azure OpenAI
const getOpenAIConfig = () => {
  const useAzure = !!import.meta.env.VITE_AZURE_OPENAI_ENDPOINT;
  
  if (useAzure) {
    return {
      apiKey: import.meta.env.VITE_AZURE_OPENAI_KEY,
      baseURL: `${import.meta.env.VITE_AZURE_OPENAI_ENDPOINT}/openai/deployments/${import.meta.env.VITE_AZURE_OPENAI_MODEL}`,
      defaultQuery: { 'api-version': '2024-02-15-preview' },
      defaultHeaders: {
        'api-key': import.meta.env.VITE_AZURE_OPENAI_KEY,
      },
    };
  } else {
    return {
      apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
    };
  }
};

let openai: OpenAI | null = null;

// Initialize OpenAI client
const initializeOpenAI = () => {
  if (!openai) {
    try {
      openai = new OpenAI(getOpenAIConfig());
    } catch (error) {
      console.warn('OpenAI client initialization failed:', error);
      openai = null;
    }
  }
  return openai;
};

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function sendChatMessage(messages: ChatMessage[]): Promise<string> {
  const client = initializeOpenAI();
  
  // If OpenAI is not configured or API key is missing, use mock responses
  if (!client || !import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
    return getMockResponse(messages[messages.length - 1].content);
  }

  try {
    const completion = await client.chat.completions.create({
      model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: messages,
      max_tokens: 500,
      temperature: 0.7,
      stream: false,
    });

    return completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.';
  } catch (error) {
    console.error('OpenAI API error:', error);
    return getMockResponse(messages[messages.length - 1].content);
  }
}

// Mock responses for demonstration when API key is not configured
function getMockResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('appointment') || lowerMessage.includes('book') || lowerMessage.includes('schedule')) {
    return `I can help you with appointments! To book a new appointment:

1. Go to the Appointments page
2. Click "Book New Appointment"
3. Select your preferred doctor and specialty
4. Choose a date and time
5. Confirm your booking

Would you like me to guide you through any specific part of the appointment booking process?`;
  }
  
  if (lowerMessage.includes('medicine') || lowerMessage.includes('medication') || lowerMessage.includes('reminder')) {
    return `I can help you manage your medications! Here's what you can do:

• Set up medication reminders with specific times
• Track your dosages and frequencies
• Add special instructions for each medication
• Monitor when to refill prescriptions

To add a new medication reminder, visit the Medicine Reminder page and click "Add New Reminder". Remember to always consult your healthcare provider before making changes to your medication routine.`;
  }
  
  if (lowerMessage.includes('health') || lowerMessage.includes('track') || lowerMessage.includes('vitals')) {
    return `Great question about health tracking! You can monitor various health metrics:

📊 **Available Tracking:**
• Weight and BMI
• Blood pressure
• Heart rate
• Sleep hours
• Steps and calories
• Water intake
• Body temperature

To log your health data, go to the Health Tracker page. Regular monitoring helps you and your healthcare providers make informed decisions about your health.`;
  }
  
  if (lowerMessage.includes('report') || lowerMessage.includes('medical record')) {
    return `I can help you with medical reports! Here's what you can do:

📄 **Medical Reports Features:**
• Upload lab results, prescriptions, and imaging reports
• Organize reports by type and date
• Add notes and descriptions
• Share reports with healthcare providers

To upload a new report, go to the Medical Reports page and click "Upload New Report". Keep your medical records organized for better healthcare management!`;
  }
  
  if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
    return `🚨 **For medical emergencies, please call emergency services immediately!**

For non-emergency situations, you can:
• Contact your primary care physician
• Use telehealth services
• Visit urgent care centers
• Check your Emergency Contacts page for saved numbers

Your health and safety are the top priority. When in doubt, seek immediate medical attention.`;
  }
  
  if (lowerMessage.includes('insurance') || lowerMessage.includes('billing') || lowerMessage.includes('payment')) {
    return `I can help with insurance and billing questions:

💳 **Insurance & Billing:**
• View your insurance coverage details
• Track medical expenses
• Submit insurance claims
• Set up payment plans
• Download billing statements

Visit the Insurance or Billing pages to manage your financial health information. Contact your insurance provider directly for specific coverage questions.`;
  }
  
  if (lowerMessage.includes('diet') || lowerMessage.includes('nutrition') || lowerMessage.includes('food')) {
    return `Nutrition is crucial for good health! Here's how I can help:

🍎 **Diet & Nutrition:**
• Access personalized diet plans
• Track nutritional intake
• Get healthy recipe suggestions
• Monitor caloric goals
• Understand dietary restrictions

Visit the Diet Plans page to explore nutrition options. Remember to consult with a registered dietitian for personalized nutrition advice, especially if you have specific health conditions.`;
  }
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('help')) {
    return `Hello! I'm your AI health assistant. I'm here to help you navigate Swasthya Connect Care and answer your health-related questions.

🏥 **I can help you with:**
• Booking and managing appointments
• Setting medication reminders
• Understanding health tracking
• Organizing medical reports
• Emergency contacts and procedures
• Insurance and billing information
• Diet and nutrition guidance

What would you like to know more about? Feel free to ask me anything!`;
  }
  
  // Default response
  return `Thank you for your question! I'm here to help you with:

• **Appointments**: Book, reschedule, or manage your medical appointments
• **Medications**: Set reminders and track your prescriptions
• **Health Tracking**: Monitor vitals, weight, exercise, and more
• **Medical Reports**: Upload and organize your health documents
• **Emergency Info**: Access important emergency contacts
• **Insurance**: Manage your coverage and billing

Could you please tell me more specifically what you'd like help with? I'm here to make managing your health easier!`;
}

// Export for use in components
export { getMockResponse };
