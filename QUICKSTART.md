# Quick Start Guide - Tic-Tac-Toe

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd d:\Web_ncao\Tuan_1
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to: **http://localhost:5173**

---

## 📦 Deploy to Vercel (Easiest)

### One-Command Deployment:
```bash
npm install -g vercel
vercel
```

That's it! You'll get a public URL like: `https://tic-tac-toe-xyz.vercel.app`

---

## 🎮 How to Play

1. **Start Playing**: Click any square to place X
2. **Take Turns**: Players alternate between X and O
3. **Win**: Get 3 in a row (horizontal, vertical, or diagonal)
4. **Time Travel**: Click move history buttons to go back
5. **Sort Moves**: Use "Sort Descending/Ascending" button
6. **View Locations**: Each move shows its (row, col) position

---

## ✨ Features Overview

### What Makes This Special:

✅ **Current Move Display**
- Shows "You are at move #X" instead of button

✅ **Dynamic Board**
- Built with loops, not hardcoded

✅ **Sort Toggle**
- Reverse move history order

✅ **Winner Highlighting**
- Winning squares turn green

✅ **Draw Detection**
- Shows draw message when appropriate

✅ **Move Locations**
- Every move shows (row, col) format

---

## 📁 Project Files

- `src/main.jsx` - All game logic and components
- `src/styles.css` - Game styling
- `index.html` - Entry point
- `package.json` - Dependencies
- `vite.config.js` - Build configuration

---

## 🐛 Troubleshooting

### Problem: npm install fails
**Solution**: 
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Problem: Dev server won't start
**Solution**: 
```bash
npx vite
```

### Problem: Port 5173 is busy
**Solution**: 
```bash
npm run dev -- --port 3000
```

---

## 🌐 Deployment Commands

### Vercel
```bash
vercel
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run deploy
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📚 Documentation

- **README.md** - Full project documentation
- **DEPLOYMENT.md** - Detailed deployment guide
- **FEATURES.md** - Complete features checklist

---

## 🎯 Assignment Requirements

| Feature | Points | Status |
|---------|--------|--------|
| Current move display | 1.8 | ✅ |
| Board with loops | 1.8 | ✅ |
| Sort toggle | 1.8 | ✅ |
| Winner highlighting | 1.8 | ✅ |
| Move locations | 1.8 | ✅ |
| Public hosting | 1.0 | Ready |

**Total**: 10.0 points

---

## 💡 Tips

1. **Always test locally first**:
   ```bash
   npm run build
   npm run preview
   ```

2. **Check for errors**:
   - Open browser console (F12)
   - Look for red error messages

3. **Before deploying**:
   - Verify all features work
   - Test time travel
   - Check winner highlighting
   - Verify draw detection

4. **After deploying**:
   - Test the live URL
   - Verify all features work online
   - Share the URL

---

## 🎉 You're All Set!

Your Tic-Tac-Toe game is ready with all advanced features!

**Next**: Deploy to Vercel with one command:
```bash
vercel
```

Good luck! 🚀
