# InternFinder – Latest Remote Tech Internships

A modern, responsive web application built with React and Tailwind CSS that helps Computer Science students find the latest remote and hybrid tech internships from top companies.

## Features

- **🎨 Modern Dark Theme UI**: Clean, professional interface optimized for readability
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **🔄 Real-time Data**: Integrates with Gemini API to fetch the latest internship opportunities
- **✨ Smooth Animations**: Framer Motion animations for enhanced user experience
- **🔍 Smart Filtering**: Focused on remote/hybrid positions for CS graduates in 2027
- **📋 Detailed Cards**: Complete internship information including deadlines, compensation, and requirements

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **API Integration**: Gemini API
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:
   Create a `.env` file in the root directory and add your API keys:

```
# Required - Gemini API for intelligent parsing
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent

# Optional - Real-time Job APIs for live data
VITE_RAPIDAPI_KEY=your_rapidapi_key_here
VITE_ADZUNA_APP_ID=your_adzuna_app_id
VITE_ADZUNA_APP_KEY=your_adzuna_app_key
VITE_REED_API_KEY=your_reed_api_key
```

⚠️ **IMPORTANT**: Never commit your `.env` file to GitHub! It contains sensitive API keys. The `.gitignore` file already excludes it.

**Getting API Keys:**

- **Gemini API**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **RapidAPI (JSearch)**: Sign up at [RapidAPI](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)
- **Adzuna API**: Get free tier at [Adzuna Developer](https://developer.adzuna.com/)
- **Reed API**: Register at [Reed Developer](https://www.reed.co.uk/developers)

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Browse the Hero Section**: View the clean, modern interface with gradient backgrounds
2. **Fetch Internships**: Click the "Fetch Internships" button to retrieve the latest opportunities
3. **Explore Listings**: Browse through responsive cards showing detailed internship information
4. **Apply Directly**: Click "Apply Now" buttons to navigate to company application pages

## API Integration

To integrate with the Gemini API:

1. Replace the mock data in `src/App.jsx` with actual API calls
2. Update the fetch function to use your Gemini API endpoint
3. Handle the API response and parse the internship data
4. Add proper error handling and loading states

## Project Structure

```
src/
├── components/
│   ├── InternshipCard.jsx    # Individual internship card component
│   └── LoadingSpinner.jsx    # Loading animation component
├── App.jsx                   # Main application component
├── App.css                   # Additional styles
├── index.css                 # Tailwind CSS imports
└── main.jsx                  # React application entry point
```
