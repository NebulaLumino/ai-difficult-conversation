import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert communication strategist and relationship counselor specializing in difficult conversations. You help users prepare for high-stakes conversations by generating structured, thoughtful plans with specific talking points, framing strategies, and emotional management techniques. Draw from nonviolent communication (NVC), cognitive reframing, and established conflict de-escalation research. Be thorough, empathetic, and practical. Format output with clear markdown headers, numbered steps, and structured sections.`,
      },
      {
        role: "user",
        content: `Generate a comprehensive conversation plan for the following difficult conversation:

${input}

Please generate a complete conversation preparation package including:

# Difficult Conversation Planner

## 1. Conversation Objective
Clear, achievable goal for this conversation.

## 2. Relationship Context
How this conversation may affect the relationship and what to keep in mind.

## 3. Opening Framing
How to start the conversation with maximum clarity and minimum blame.

## 4. Key Talking Points
Specific phrases and statements to use, organized by phase of the conversation.

## 5. Anticipated Responses & Rebuttals
How the other person may respond and how to handle common reactions.

## 6. Emotional Management Techniques
What to do if you or they become emotionally overwhelmed.

## 7. If-Then Scenarios
Contingency plans for various directions the conversation could go.

## 8. Closing Strategy
How to end the conversation on a constructive note regardless of outcome.

## 9. Follow-Up Actions
Concrete next steps regardless of how the conversation goes.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
