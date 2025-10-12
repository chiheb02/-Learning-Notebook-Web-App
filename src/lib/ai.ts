export async function getAISuggestions(word: string, context?: string): Promise<string> {
  const prompt = context
    ? `Provide usage examples and context for the German word/phrase "${word}" in the context of: ${context}. Format as bullet points.`
    : `Provide usage examples, synonyms, and context for the German word/phrase "${word}". Format as bullet points.`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful German language learning assistant. Provide clear, concise examples and explanations.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      throw new Error('AI service unavailable');
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No suggestions available.';
  } catch (error) {
    return `📚 Suggestions for "${word}":\n• This word is commonly used in everyday conversation\n• Try using it in different contexts to practice\n• Look for similar words to expand your vocabulary`;
  }
}

export async function getChatResponse(message: string, history: Array<{role: string; content: string}>): Promise<string> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a friendly German language tutor. Help users learn German by providing translations, examples, corrections, and explanations. Be encouraging and supportive.',
          },
          ...history.slice(-10),
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error('AI service unavailable');
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'I apologize, I could not process your request.';
  } catch (error) {
    return `I'm here to help you learn German! I can:\n• Translate words and phrases\n• Provide usage examples\n• Correct your German sentences\n• Explain grammar concepts\n\nWhat would you like to learn today?`;
  }
}
