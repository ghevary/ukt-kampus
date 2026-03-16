import { streamText, convertToModelMessages, UIMessage } from 'ai';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { SYSTEM_PROMPT } from '@/lib/ai/prompts';
import { searchPrograms, compareUniversities, predictUkt } from '@/lib/ai/tools';

export const maxDuration = 30;

// Create an OpenRouter provider using the OpenAI-compatible wrapper
const openrouter = createOpenAICompatible({
  name: 'openrouter',
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
});

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: openrouter('qwen/qwen3-coder:free'),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      tools: {
        searchPrograms,
        compareUniversities,
        predictUkt,
      },
      // @ts-ignore: maxSteps works in runtime despite local type definition mismatches
      maxSteps: 5,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("OpenRouter Stream Error:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch response from OpenRouter." }), { status: 500 });
  }
}
