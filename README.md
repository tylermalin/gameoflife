# Life: The Game

An auto-running life simulation game built with React, featuring HUD stats over dynamic backgrounds.

## Features

- **Auto-running simulation** - Watch your life unfold automatically at constant speed
- **Dynamic backgrounds** - 22 background images change based on life events
- **Real-time HUD stats** - Track cash, debt, happiness, stress, and more
- **Life events** - Experience major milestones from age 18 to 49
- **Visual effects** - Intensity-based visual feedback and animations
- **Hail Mary endings** - Choose your path after hitting rock bottom (Consulting, Ventures, Love, or Family)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Play

1. The simulation starts automatically when you load the page
2. Watch as your life events unfold automatically at 4x speed
3. Monitor your stats in real-time via the HUD overlay
4. Experience the highs and lows of life from 18 to 49
5. At age 49, make your final choice: Consulting, New Ventures, Find Love, or Focus on Family

## Deployment

### Deploy to Vercel

1. Push your code to GitHub (already done)
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository: `https://github.com/tylermalin/gameoflife`
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"

The `vercel.json` file is already configured for optimal Vite deployment.

### Environment Variables

No environment variables required for this project.

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

## Project Structure

```
LifetheGame/
├── public/
│   └── images/          # Game images (22 life event images + 4 ending images)
├── src/
│   ├── components/
│   │   └── LifePOVGame.jsx  # Main game component
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── vercel.json          # Vercel deployment configuration
```

