# Mural Analyzer

Reads sticky notes and widgets from a Mural board and analyzes them using Azure OpenAI.

## Stack

- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS + TanStack Query
- **Backend**: Spring Boot 3 (Java 21) + Spring Security OAuth2 + WebClient

## One-time Setup

### 1. Register a Mural App

1. Go to [https://developers.mural.co](https://developers.mural.co) and sign in
2. Create a new application
3. Set the redirect URI to: `http://localhost:8080/login/oauth2/code/mural`
4. Enable scopes: `murals:read`, `rooms:read`, `identity:read`
5. Copy the **Client ID** and **Client Secret**

### 2. Gather Azure OpenAI credentials

You need:
- **Endpoint** (e.g. `https://my-resource.openai.azure.com`)
- **API Key**
- **Deployment name** (e.g. `gpt-4o`)

## Running the Application

### Backend

Set environment variables (or create a `.env` file and export them):

```bash
export MURAL_CLIENT_ID=your_mural_client_id
export MURAL_CLIENT_SECRET=your_mural_client_secret
export AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
export AZURE_OPENAI_API_KEY=your_azure_openai_key
export AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

Then run:

```bash
cd backend
mvn spring-boot:run
```

Backend starts on **http://localhost:8080**

### Frontend

```bash
cd frontend
npm run dev
```

Frontend starts on **http://localhost:5173** (proxies `/api`, `/oauth2`, `/login` to backend)

## Usage

1. Open [http://localhost:5173](http://localhost:5173)
2. Click **Login with Mural** — you'll be redirected to Mural's login page
3. After login you'll be redirected back to the app
4. Select a mural from the left panel
5. View all widgets/sticky notes
6. Click **Analyze with Azure OpenAI** to get a summary, themes, and key insights

## Project Structure

```
mural-analyzer/
├── frontend/          # React + Vite + TypeScript
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── types/
└── backend/           # Spring Boot
    └── src/main/java/com/muralanalyzer/
        ├── config/
        ├── controller/
        ├── model/
        └── service/
```
"# MuralPoc" 
