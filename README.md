# Human vs AI Essay Detector

A modern **Next.js frontend** application that detects whether an essay is **AI-generated** or **human-written** using machine learning predictions from a Flask backend.

## Features

- **AI Detection**: Classifies essays as Human or AI-generated with confidence scores
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS
- **Real-time Predictions**: Fast predictions powered by Naive Bayes and TF-IDF models
- **Detailed Analysis**: Shows confidence percentages and reasoning behind predictions
- **Easy to Use**: Simple textarea input with copy, check, and clear buttons

## Tech Stack

### Frontend
- **Framework**: Next.js 16
- **UI Components**: Tailwind CSS, shadcn/ui
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Backend (Flask)
- **Framework**: Flask
- **ML Models**: Scikit-learn, Naive Bayes Classifier
- **NLP Tools**: NLTK, Textstat
- **Vectorization**: TF-IDF

## Project Structure

```
human-vs-ai-essay-detector/
├── app/
│   ├── api/
│   │   └── predict/
│   │       └── route.ts          # API proxy to Flask backend
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── detector-form.tsx         # Form component with API integration
│   └── result-display.tsx        # Results display component
├── public/
│   └── images/
│       └── back-pic.jpg          # Background image
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Prerequisites

Before running this Next.js frontend, you need:

1. **Node.js** 18+ installed
2. **Flask Backend** running on `http://localhost:5000` with:
   - `naive_bayes.pkl` and `tfidf.pkl` models
   - `/predict` endpoint accepting POST requests with `essay` parameter

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd human-vs-ai-essay-detector

# Install dependencies
pnpm install
# or npm install / yarn install
```

### 2. Start the Development Server

```bash
pnpm dev
# or npm run dev
```

The application will be available at `http://localhost:3000`

## How It Works

### Frontend Flow
1. User enters essay text in the textarea
2. Clicks "Check Essay" button
3. Text is sent to Next.js API route (`/api/predict`)
4. API route proxies request to Flask backend at `localhost:5000`
5. Flask returns prediction with confidence scores
6. Results are displayed with color-coded feedback (Green = Human, Red = AI)

### API Integration

The Next.js app connects to your Flask backend through an API proxy:

**Request Format:**
```
POST /api/predict
Content-Type: application/json

{
  "essay": "Your essay text here..."
}
```

**Response Format:**
```json
{
  "prediction": "human",
  "confidence": 0.85,
  "ai_confidence": 0.15,
  "analysis": {
    "word_length": 450,
    "vocabulary_richness": 0.72,
    "stopword_ratio": 0.32,
    "reasoning": "High vocabulary richness and natural word patterns indicate human writing"
  }
}
```

## Configuration

### Flask Backend URL

By default, the app expects Flask to be running on `http://localhost:5000`.

If your Flask backend runs on a different URL, update the API route:

**File:** `app/api/predict/route.ts`

```typescript
const FLASK_API_URL = 'http://YOUR_FLASK_URL:5000/predict';
```

## Building for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## Environment Variables

No environment variables are required for local development. The app communicates with Flask on localhost:5000.

For production deployment:
- Update `FLASK_API_URL` in `app/api/predict/route.ts` to your production Flask endpoint
- Consider using environment variables for the API URL

## Usage Example

1. Open `http://localhost:3000`
2. Paste or type an essay into the text area
3. Click "Check Essay" button
4. Wait for the prediction result
5. View the confidence scores and detailed analysis
6. Use "Copy Text" to copy the essay or "Clear" to reset

## Features in Detail

### Prediction Results
- **Prediction**: Human or AI classification
- **Confidence Score**: Percentage confidence in the prediction
- **Analysis Metrics**:
  - Word length and complexity
  - Vocabulary richness index
  - Stopword ratio
  - Detailed reasoning about the classification

### UI Components
- **Text Input**: Large textarea for essay input with character counter
- **Action Buttons**: Copy, Check, and Clear with hover effects
- **Result Display**: Color-coded results with detailed breakdown
- **Loading State**: Spinner animation while waiting for prediction

## Troubleshooting

### "Network Error" When Checking Essay
- Ensure Flask backend is running on `http://localhost:5000`
- Check that the Flask `/predict` endpoint is accessible
- Verify CORS is enabled on Flask backend (if running on different machine)

### Models Not Found
- Ensure `naive_bayes.pkl` and `tfidf.pkl` are in Flask's models directory
- Restart Flask after placing model files

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

## Future Improvements

- Add support for multiple languages
- Implement plagiarism detection
- Add document upload functionality
- Deploy to production (Vercel, AWS, etc.)
- Integrate advanced NLP models (Transformers, GPT-based classifiers)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.



---

Built with Next.js and Flask to explore the thin line between human creativity and artificial intelligence.
