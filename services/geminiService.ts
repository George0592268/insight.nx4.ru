import { Idea, DeepAnalysis } from "../types";

// Using OpenRouter to access Gemini (or other models)
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL_NAME = "google/gemini-2.0-flash-001"; // Cost-effective and fast

// Helper to clean JSON string from Markdown code blocks
const cleanJsonString = (str: string): string => {
  return str.replace(/^```json\s*/, '').replace(/\s*```$/, '');
};

const openRouterFetch = async (apiKey: string, messages: any[], responseSchema?: any) => {
  if (!apiKey) throw new Error("API Key is missing");

  const body: any = {
    model: MODEL_NAME,
    messages: messages,
    temperature: 0.7,
  };

  // Note: OpenRouter supports 'response_format' for some models, but strict schema 
  // enforcement varies. We rely on system prompt instructions for structure here.
  
  const response = await fetch(OPENROUTER_API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin, // Required by OpenRouter
      "X-Title": "IdeaForge AI",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("OpenRouter Error:", errorData);
    throw new Error(`API Request Failed: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
};

export const generateIdeas = async (
  apiKey: string,
  role: string,
  context: string,
  industries: string[]
): Promise<Idea[]> => {
  const prompt = `
    Роль: ${role}
    Контекст: ${context}
    Целевые отрасли: ${industries.join(", ")}

    Сгенерируй 6 качественных, уникальных идей для IT/Software стартапов на основе контекста выше.
    Ответ ДОЛЖЕН быть строго валидным JSON объектом с массивом "ideas".
    Структура каждой идеи:
    - problem: string (описание проблемы на русском)
    - solution: string (решение, макс. 2 предложения на русском)
    - priority: "High" | "Medium" | "Low" (оставь на английском для кода)
    - estimatedImpact: number (1-10)
    - rootCauses: string[] (массив из 2 коренных причин на русском)

    Пример JSON:
    {
      "ideas": [
        { "problem": "...", "solution": "...", "priority": "High", "estimatedImpact": 9, "rootCauses": ["...", "..."] }
      ]
    }
  `;

  try {
    const content = await openRouterFetch(apiKey, [{ role: "user", content: prompt }]);
    const jsonStr = cleanJsonString(content);
    const json = JSON.parse(jsonStr);
    
    return (json.ideas || []).map((idea: any, index: number) => ({
      ...idea,
      id: `idea-${Date.now()}-${index}`,
      isAnalyzed: false,
    }));
  } catch (error) {
    console.error("Failed to generate ideas:", error);
    throw new Error("Не удалось сгенерировать идеи. Проверьте API ключ и попробуйте снова.");
  }
};

export const generateDeepAnalysis = async (apiKey: string, idea: Idea): Promise<DeepAnalysis> => {
  const prompt = `
    Проведи глубокий бизнес-анализ этой идеи стартапа:
    Проблема: ${idea.problem}
    Решение: ${idea.solution}

    Ответ ДОЛЖЕН быть строго валидным JSON со следующей структурой (все тексты на русском):
    {
      "audit": { 
        "problems": [{"title": "...", "description": "...", "rootCause": "..."}], 
        "solutions": [{"title": "...", "description": "..."}] 
      },
      "modules": [{"name": "...", "hours": 0, "cost": 0, "priority": "High/Medium/Low"}],
      "roadmap": [{"phase": "...", "tasks": ["..."], "duration": "..."}],
      "investor": { "value": "$...", "roi": "...%", "marketSize": "$..." },
      "marketData": [{"name": "...", "value": 0}] 
    }
    
    marketData должен содержать 4-5 точек данных для круговой диаграммы (например, доли рынка).
  `;

  try {
    const content = await openRouterFetch(apiKey, [{ role: "user", content: prompt }]);
    const jsonStr = cleanJsonString(content);
    const data = JSON.parse(jsonStr);
    return data as DeepAnalysis;
  } catch (error) {
    console.error("Deep analysis failed:", error);
    throw new Error("Анализ не удался.");
  }
};

export const generateLandingPageCopy = async (apiKey: string, idea: Idea): Promise<string> => {
  const prompt = `
    Создай текст для продающего лендинга (в формате Markdown) для следующего продукта:
    Проблема: ${idea.problem}
    Решение: ${idea.solution}

    Структура:
    1. Главный заголовок и подзаголовок
    2. 3 Ключевых преимущества (с эмодзи)
    3. Как это работает (3 шага)
    4. Призыв к действию (CTA)

    Тон: профессиональный, убедительный. Язык: Русский.
  `;

  try {
    const content = await openRouterFetch(apiKey, [{ role: "user", content: prompt }]);
    return content || "Контент не сгенерирован.";
  } catch (error) {
    console.error("Landing page generation failed:", error);
    return "Ошибка генерации лендинга.";
  }
};