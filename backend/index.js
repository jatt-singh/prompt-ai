require('dotenv').config();

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

// OpenAI client setup
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Same helper function, different SDK syntax
async function askAI(prompt) {
  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',   // cheap and fast — good for learning
    max_tokens: 500,
    messages: [{ role: 'user', content: prompt }]
  });
  return response.choices[0].message.content;
}

// Everything below stays EXACTLY the same as before
app.post('/api/chain', async (req, res) => {
  try {
    const step1 = await askAI(
      'Pick one specific business industry that would be interesting for an Agentic AI opportunity. Give the industry name and one sentence why. Be specific.'
    );

    const step2 = await askAI(
      `You are a domain expert in: ${step1}. Describe one specific pain point in this industry that is handled manually or inefficiently. 2-3 sentences.`
    );

    const step3 = await askAI(
      `Industry: ${step1}\n\nPain point: ${step2}\n\nPropose a practical Agentic AI solution. Describe what the agent does, what tools it uses, and what humans stay in control of. 3-4 sentences.`
    );

    res.json({ step1, step2, step3 });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});