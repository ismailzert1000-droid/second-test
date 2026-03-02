export default async function handler(req, res) {
  const { text } = req.body;

  const prompt = `
You are a linguistic analysis AI.

Based ONLY on subtle grammar patterns, word choice, and sentence structure,
guess the writer's most likely native language.

Return response in this format:

"You might be a native speaker of X."
Confidence: X%

Text:
"${text}"
`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    })
  });

  const data = await response.json();
  const result = data.choices[0].message.content;

  res.status(200).json({ result });
}