# Botpress AI Integration Setup

This application uses Botpress AI to power the German learning assistant chatbot and AI suggestions feature.

## Quick Start

### 1. Create a Botpress Account

1. Go to [botpress.com](https://botpress.com)
2. Sign up for a free account
3. Create a new bot

### 2. Configure Your Bot

1. In your Botpress dashboard, navigate to your bot
2. Design your bot to be a German language tutor:
   - Add intents for translations, grammar questions, vocabulary help
   - Create flows for common learning scenarios
   - Or use Botpress's AI to automatically handle conversations

### 3. Install Chat Integration

1. In your bot dashboard, go to **Integrations**
2. Find and install the **Chat** integration
3. Click on the Chat integration to open its configuration
4. Copy your **Webhook ID** (it looks like: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

### 4. Configure the Application

1. Open the `.env` file in your project root
2. Replace `your_webhook_id_here` with your actual Webhook ID:

```env
VITE_BOTPRESS_WEBHOOK_ID=your-actual-webhook-id-here
```

### 5. Restart the Development Server

After updating the `.env` file, restart your development server to apply the changes.

## Features Powered by Botpress

Once configured, your German learning app will have:

1. **Intelligent Chatbot**: Ask questions about German grammar, get translations, and practice conversations
2. **AI Suggestions**: Get contextual examples and usage suggestions for each vocabulary entry
3. **Personalized Learning**: The bot adapts to your learning style and provides relevant examples

## Bot Configuration Tips

### Suggested Bot Personality

Configure your Botpress bot with this personality:

```
You are a friendly and encouraging German language tutor. Your goal is to help learners of all levels improve their German skills. You should:

- Provide clear translations between German and English/French
- Give practical examples of word usage in context
- Explain grammar concepts in simple terms
- Encourage learners and celebrate their progress
- Correct mistakes gently and constructively
- Suggest related vocabulary and expressions
- Use simple German sentences for beginners, more complex for advanced learners
```

### Recommended Bot Features

1. **Translation Intent**: Handle requests like "translate X to German"
2. **Example Intent**: Provide usage examples for specific words
3. **Grammar Intent**: Explain German grammar rules
4. **Correction Intent**: Help users correct their German sentences
5. **Vocabulary Intent**: Suggest related words and synonyms

## Fallback Mode

If the Botpress Webhook ID is not configured, the application will:

- Display helpful setup instructions to users
- Provide basic static responses
- Continue to work for vocabulary management features

## Troubleshooting

### Bot Not Responding?

1. Check that your Webhook ID is correct in `.env`
2. Verify the Chat integration is enabled in Botpress
3. Check browser console for error messages
4. Ensure your Botpress bot is published and active

### Getting Generic Responses?

The application uses fallback responses when Botpress is not configured. Make sure:

1. Your Webhook ID is properly set
2. The environment variable is using the `VITE_` prefix
3. You've restarted the development server after changing `.env`

## Resources

- [Botpress Documentation](https://botpress.com/docs)
- [Chat API Reference](https://botpress.com/docs/api-reference/chat-api/introduction)
- [Creating Your First Bot](https://botpress.com/docs/getting-started)

## Need Help?

Visit the [Botpress Community](https://discord.botpress.com) for support and questions.
