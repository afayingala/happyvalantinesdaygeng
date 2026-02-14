# Romantic Timeline App

A beautiful, romantic timeline website built with React. Perfect for sharing your love story.

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation Steps

1. **Extract the ZIP file**
   ```bash
   unzip romantic-timeline-app.zip
   cd romantic-timeline-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, navigate to that URL manually

## 📁 Project Structure

```
romantic-timeline-app/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── RomanticTimeline.js
│   │   ├── RomanticTimeline.css
│   │   ├── HeroSection.js
│   │   ├── MomentsSection.js
│   │   ├── TimelineStory.js
│   │   ├── ValentineSection.js
│   │   ├── RiddleSection.js
│   │   └── FinalMessage.js
│   ├── App.js              # Main app component
│   ├── App.css
│   ├── index.js            # Entry point
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Customization

### Change Images
Replace the Unsplash URLs in the component files with your own images:
- `MomentsSection.js` - Update the moments array
- `TimelineStory.js` - Update the stories array
- `ValentineSection.js` - Update the valentineVideos array

### Change Text
Edit the text content in each component:
- `HeroSection.js` - Hero title and subtitle
- `TimelineStory.js` - Story chapters and text
- `RiddleSection.js` - Riddle questions and answers
- `FinalMessage.js` - Final message

### Change Colors
Modify the CSS in `RomanticTimeline.css`:
- Main pink: `#ff6b8a`
- Dark pink: `#ff4d6d`
- Light pink backgrounds: `#ffe4e9`, `#fff0f3`

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs tests
- `npm run eject` - Ejects from Create React App (not recommended)

## 📦 Building for Production

To create a production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready to deploy.

## 🌐 Deployment

You can deploy this app to:
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repo
- **GitHub Pages**: Use `gh-pages` package
- **Any static hosting service**

## 💡 Features

- ✅ Responsive design (mobile & desktop)
- ✅ Beautiful typography with Google Fonts
- ✅ Smooth animations and transitions
- ✅ Interactive riddle section
- ✅ Elegant photo layouts (grid, polaroid, timeline)
- ✅ Customizable content and styling

## 📝 License

This project is open source and available for personal use.

## 🤝 Support

If you encounter any issues:
1. Make sure Node.js is installed: `node --version`
2. Delete `node_modules` and run `npm install` again
3. Clear your browser cache
4. Check the browser console for errors

Enjoy creating your romantic timeline! ❤️
