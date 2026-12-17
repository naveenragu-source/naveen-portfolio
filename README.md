# Naveen Kumar R — Portfolio

A responsive, editorial-style personal portfolio for a data science / machine learning student. Built with plain HTML, CSS and JavaScript, with a small Express backend for a live AI portfolio assistant.

## Design direction

The visual direction borrows broad principles from award-winning portfolio work and modern product sites: bold typographic hierarchy, restrained color, a strong visual motif, clear project storytelling, generous spacing, responsive layouts and purposeful motion. Inspiration research: [Web Design Awards portfolio archive](https://www.webdesignawards.io/categories/portfolio) and [Colorlib developer portfolio examples](https://colorlib.com/wp/developer-portfolios/).

## Run locally (Windows / VS Code)

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. In the terminal, run:

   ```powershell
   npm install
   ```

4. Copy `.env.example` to `.env` and add your OpenAI API key:

   ```env
   OPENAI_API_KEY=your_real_api_key
   OPENAI_MODEL=gpt-5.5
   PORT=3000
   ```

5. Start the site:

   ```powershell
   npm start
   ```

6. Open `http://localhost:3000` in your browser.

The chat uses the OpenAI Responses API through the official Node SDK. Your key stays on the server and is never sent to the browser. API usage is billed separately from a ChatGPT subscription; check your API billing/credits before use.

## Before publishing — important personal details to complete

- Replace `YOUR_EMAIL@example.com` in `public/index.html` with your actual professional email.
- Add verified GitHub and LinkedIn links (the current design intentionally avoids guessing them).
- Add repository / live-demo links to each project only after verifying them.
- Review each project description, tools list and project status for accuracy.
- Consider adding a real headshot if you want a more personal profile.

## Deployment

This project needs a Node.js host because the chatbot API route runs on the server. Deploy to a Node-compatible host (for example Render, Railway or a VPS), set `OPENAI_API_KEY`, `OPENAI_MODEL` and `PORT` as environment variables in the host dashboard, and deploy the whole project. Do not commit `.env` or expose the API key in frontend JavaScript.

## Chatbot notes

- The assistant has portfolio-specific context about the four projects and current skill areas.
- It keeps the most recent 12 messages in the browser session.
- A per-IP rate limit is enabled on the chat endpoint.
- If no API key is configured, the portfolio still loads; the chatbot returns a setup message.
