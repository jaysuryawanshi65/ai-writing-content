# AI Writing Content Assistant

A powerful AI-powered writing assistant built with the MERN stack (MongoDB, Express, React, Node.js) and Google's Gemini API. This application helps users analyze text for sentiment and tone, check grammar, and correct spelling errors.

## Features

- **Text Analysis**: Analyze text to determine sentiment (Positive, Negative, Neutral), tone (Professional, Casual, etc.), and readability scores.
- **Grammar Check**: Identify and correct grammar mistakes with detailed explanations.
- **Spell Check**: Detect and fix spelling errors instantly.
- **Modern UI**: Built with React and Tailwind CSS for a clean, responsive, and user-friendly interface.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js
- **AI Engine**: Google Gemini API (gemini-2.0-flash)

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Google Gemini API Key.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/jaysuryawanshi65/ai-writing-content.git
    cd ai-writing-content
    ```

2.  **Setup Server:**
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in the `server` directory:
    ```env
    PORT=8000
    GEMINI_API_KEY=your_gemini_api_key_here
    ```
    Start the server:
    ```bash
    npm run dev
    ```

3.  **Setup Client:**
    Open a new terminal and navigate to the `client` directory:
    ```bash
    cd ../client
    npm install
    npm run dev
    ```

4.  **Open the App:**
    Visit `http://localhost:5173` in your browser.

## Project Structure

- `client/`: React frontend application.
- `server/`: Express backend API.

## API Endpoints

- `POST /api/analyze`: Analyzes text for sentiment, tone, and readability.
- `POST /api/grammercheck`: Checks and corrects grammar.
- `POST /api/spellcheck`: Checks and corrects spelling.

## License

This project is licensed under the MIT License.
