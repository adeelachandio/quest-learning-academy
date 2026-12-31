# Quest Learning Academy

React + Vite website with the Quest AI bilingual academy assistant.

## Run locally

Requirements: Node.js 20 or newer.

1. Install packages: `npm install`
2. Create a `.env` file in the project root and add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_real_api_key_here
   ```

3. Start the local AI API in terminal 1: `npm run server`
4. Start the website in terminal 2: `npm run dev`
5. Open `http://localhost:3000`.

The AI key is read only by the server. It is not embedded in the browser bundle.

## Deploy to Netlify

1. Push this project to a GitHub repository and import it into Netlify.
2. Build command: `npm run build`; publish directory: `dist`. The included `netlify.toml` configures the serverless function.
3. In Netlify, open **Site configuration → Environment variables** and add `GEMINI_API_KEY` with your key. Make it available to Functions.
4. Redeploy the site. Netlify will serve the AI endpoint at `/api/chat`.

Do not upload your `.env` file or commit your API key to GitHub. Gemini API usage is subject to Google's current model availability, quotas and pricing.

## Academy information used by Quest AI

The assistant's knowledge and accuracy rules are maintained in `api/chat-handler.mjs`. Update that file whenever the academy's official courses, faculty, contact details or hours change.
