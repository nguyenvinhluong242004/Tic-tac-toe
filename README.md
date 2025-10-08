# Tic-Tac-Toe React App

A complete implementation of the React Tic-Tac-Toe tutorial with all advanced features.

## Features Implemented

### Base Game
- ✅ Complete Tic-Tac-Toe game with React
- ✅ Time travel functionality to jump to any move
- ✅ Move history tracking

### Advanced Features (All 1.8 points each)

1. **Current Move Display** (1.8 points)
   - Shows "You are at move #..." instead of a button for the current move
   - Different styling to highlight the current position

2. **Board with Loops** (1.8 points)
   - Board component uses two nested loops (rows and columns)
   - No hardcoded square components
   - Dynamic board generation

3. **Sort Toggle** (1.8 points)
   - Toggle button to sort moves in ascending or descending order
   - Clearly labeled button that shows current sort direction

4. **Winner Highlighting** (1.8 points)
   - Winning squares are highlighted in green
   - Draw message displayed when all squares are filled with no winner
   - Status message shows winner or draw result

5. **Move Locations** (1.8 points)
   - Each move displays its location in (row, col) format
   - Location shown next to both buttons and current move text

## Project Structure

```
Tuan_1/
├── index.html          # Main HTML file
├── package.json        # Project dependencies
├── vite.config.js      # Vite configuration
└── src/
    ├── main.jsx        # Main React component with all game logic
    └── styles.css      # Styling for the game
```

## Running Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd d:\Web_ncao\Tuan_1
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

### Building for Production

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts. Your app will be deployed and you'll get a public URL.

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Add base path to vite.config.js:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'
})
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Render

1. Push your code to GitHub
2. Go to https://render.com
3. Create a new "Static Site"
4. Connect your GitHub repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Click "Create Static Site"

## How to Play

1. Click on any empty square to place your mark (X or O)
2. Players alternate turns
3. First player to get 3 marks in a row (horizontally, vertically, or diagonally) wins
4. Winning squares will be highlighted in green
5. If all squares are filled with no winner, a draw is declared

## Features Demonstration

- **Time Travel**: Use the move history buttons on the right to jump to any previous move
- **Current Position**: The current move is displayed as text instead of a button
- **Move Locations**: Each move shows its position as (row, col)
- **Sort History**: Click the sort button to reverse the order of the move list
- **Winner Highlight**: Winning squares turn green when someone wins
- **Draw Detection**: Game shows "Draw: No winner!" when all squares are filled

## Technologies Used

- React 18.2.0
- Vite 5.0.8
- Modern JavaScript (ES6+)

## Score Breakdown

1. Base Tic-Tac-Toe with time travel: Foundation
2. Current move display: 1.8 points ✅
3. Board with loops: 1.8 points ✅
4. Sort toggle: 1.8 points ✅
5. Winner highlighting + draw: 1.8 points ✅
6. Move locations: 1.8 points ✅
7. Upload to public host: 1 point ⏳

**Total: 9/10 points** (pending deployment)

## License

MIT License - Feel free to use this code for learning purposes.
