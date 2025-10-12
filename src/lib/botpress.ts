import { Client } from '@botpress/chat';

const webhookId = import.meta.env.VITE_BOTPRESS_WEBHOOK_ID;

if (!webhookId || webhookId === 'your_webhook_id_here') {
  console.warn('Botpress webhook ID not configured. Using fallback responses.');
}

let client: Client | null = null;
let currentUser: { id: string } | null = null;
let currentConversation: { id: string } | null = null;

async function initializeClient() {
  if (!webhookId || webhookId === 'bp_bak_SJzCWpVO2ftMHMytzak3nAxRP-noHMmEoiJ3') {
    return null;
  }

  if (!client) {
    try {
      client = new Client({ webhookId });

      const { user } = await client.createUser({});
      currentUser = user;

      const { conversation } = await client.createConversation({});
      currentConversation = conversation;

      return client;
    } catch (error) {
      console.error('Failed to initialize Botpress client:', error);
      return null;
    }
  }

  return client;
}

export async function sendMessageToBotpress(message: string): Promise<string> {
  try {
    const botpressClient = await initializeClient();

    if (!botpressClient || !currentConversation) {
      return getFallbackResponse(message);
    }

    await botpressClient.createMessage({
      conversationId: currentConversation.id,
      payload: {
        type: 'text',
        text: message,
      },
    });

    const { messages } = await botpressClient.listMessages({
      conversationId: currentConversation.id,
    });

    const botMessages = messages
      .filter((msg) => msg.direction === 'incoming')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    if (botMessages.length > 0 && botMessages[0].payload.type === 'text') {
      return botMessages[0].payload.text;
    }

    return 'I received your message but could not generate a response.';
  } catch (error) {
    console.error('Error communicating with Botpress:', error);
    return getFallbackResponse(message);
  }
}

export async function getBotpressSuggestions(word: string, context?: string): Promise<string> {
  const prompt = context
    ? `Provide usage examples and context for the German word/phrase "${word}" in the context of: ${context}. Format as bullet points.`
    : `Provide usage examples, synonyms, and context for the German word/phrase "${word}". Format as bullet points.`;

  try {
    return await sendMessageToBotpress(prompt);
  } catch (error) {
    return getFallbackResponse(prompt);
  }
}

function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('translate') || lowerMessage.includes('übersetz')) {
    return `I'm your German learning assistant! To use the AI features, please configure your Botpress webhook ID in the .env file.\n\nIn the meantime, I can help you with:\n• Organizing your vocabulary\n• Tracking your learning progress\n• Providing basic learning tips`;
  }

  if (lowerMessage.includes('example') || lowerMessage.includes('beispiel')) {
    return `To get AI-powered examples and suggestions, please set up your Botpress bot:\n\n1. Go to botpress.com and create a bot\n2. Install the Chat integration\n3. Copy your webhook ID\n4. Add it to your .env file as VITE_BOTPRESS_WEBHOOK_ID`;
  }

  if (lowerMessage.includes('help') || lowerMessage.includes('hilfe')) {
    return `I'm here to help you learn German! 🇩🇪\n\n**What I can do:**\n• Translate words and phrases\n• Provide usage examples\n• Explain grammar concepts\n• Correct your sentences\n\n**To enable AI features:**\nConfigure your Botpress webhook ID in the .env file.\n\nWhat would you like to learn today?`;
  }

  return `Hello! I'm your German tutor assistant.\n\n**To enable AI-powered conversations:**\n1. Create a bot at botpress.com\n2. Get your webhook ID from the Chat integration\n3. Add it to .env as VITE_BOTPRESS_WEBHOOK_ID\n\nOnce configured, I can help you with translations, examples, and grammar explanations!`;
}
