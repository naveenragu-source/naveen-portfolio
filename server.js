import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/chat', rateLimit({ windowMs: 60_000, limit: 12, standardHeaders: 'draft-7', legacyHeaders: false }));

const portfolioContext = `You are the portfolio assistant for Naveen Kumar R, a final-year student focused on data science, machine learning and practical Python applications. Help visitors understand his skills, projects and interests. Be concise, friendly and factual. Do not invent experience, employment, awards, metrics, contact details or project results. If asked for contact details, direct visitors to the Contact section and say the owner should add verified links there.\n\nSkills and tools: Python, Pandas, NumPy, scikit-learn, Excel, SQL (learning), Git/GitHub, Streamlit, machine learning and deep learning fundamentals.\n\nProjects:\n1) Emergency Room Overload Early Warning System: a machine-learning research project that predicts next-hour emergency-room overload risk and explores explainability with SHAP.\n2) Respiratory Risk Prediction (MiniRespire): a project combining air-quality context and patient health information; includes GRU/LSTM and multimodal model experiments.\n3) Medicinal Plant Intelligence: a Streamlit application using trained ResNet50 and MobileNetV2 models to identify medicinal plant classes and present plant information.\n4) ExcelPulse: a Python/Pandas-based Excel analytics dashboard concept for sales data, including revenue, transactions, product summaries and trends.\n\nHe is interested in data science / ML internships and research-oriented projects, especially privacy-preserving AI. Do not claim that a project is deployed publicly unless the visitor provides a verified URL.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
      return res.status(400).json({ error: 'Please send a valid conversation (up to 12 messages).' });
    }
    const clean = messages.slice(-12).map((m) => {
      if (!['user', 'assistant'].includes(m.role) || typeof m.content !== 'string') throw new Error('Invalid message format');
      return { role: m.role, content: m.content.slice(0, 2000) };
    });
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'The AI assistant is not configured yet. Please add an API key to the server environment.' });
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: portfolioContext,
      input: clean,
      max_output_tokens: 350
    });
    res.json({ reply: response.output_text || 'I could not generate a reply. Please try again.' });
  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: 'The assistant ran into a problem. Please try again in a moment.' });
  }
});

app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}`));
