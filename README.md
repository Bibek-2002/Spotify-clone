# 🎵 Spotify Clone - Premium Edition

<div align="center">

![Spotify Clone](https://img.shields.io/badge/Spotify-Clone-1DB954?style=for-the-badge&logo=spotify&logoColor=white)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**A stunning, feature-rich Spotify clone with modern UI/UX, smooth animations, and real music playback functionality.**

[Live Demo](http://spotify-codewithbalaji.vercel.app) • [Features](#-features) • [Installation](#-installation) • [Deploy](#-deployment)

</div>

---

## ✨ Features

### 🎨 **Beautiful Modern UI**
- ✅ **Glassmorphism Effects** - Stunning frosted glass design elements
- ✅ **Smooth Animations** - Fade-in, slide-in, and scale animations throughout
- ✅ **Hover Effects** - Interactive cards with play button overlays
- ✅ **Gradient Backgrounds** - Dynamic album-based color gradients
- ✅ **Custom Scrollbars** - Sleek, Spotify-themed scrollbars
- ✅ **Responsive Design** - Perfect on mobile, tablet, and desktop

### 🎵 **Advanced Music Player**
- ✅ **Full Playback Controls** - Play, pause, next, previous
- ✅ **Volume Control** - Adjustable volume with mute functionality
- ✅ **Shuffle Mode** - Random song playback
- ✅ **Repeat Mode** - Loop songs or playlists
- ✅ **Progress Bar** - Seek to any position in the track
- ✅ **Auto-play Next** - Seamless track transitions
- ✅ **Like Songs** - Favorite your tracks

### 🎯 **Enhanced User Experience**
- ✅ Dynamic greeting based on time of day
- ✅ Real-time track information display
- ✅ Album and playlist browsing
- ✅ Smooth page transitions
- ✅ Interactive navigation

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework with Hooks |
| **Vite** | Lightning-fast Build Tool |
| **React Router DOM** | Client-side Routing |
| **Tailwind CSS** | Utility-first Styling |
| **Context API** | State Management |
| **HTML5 Audio API** | Music Playback |

## 🚀 Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **npm**, **yarn**, or **pnpm**

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/codewithbalaji/spotify-clone.git
   cd spotify-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to `http://localhost:5173`

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

## 🌐 Deployment

### Deploy to Netlify

#### Option 1: Drag & Drop (Quickest)
1. Run `npm run build`
2. Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

#### Option 2: Git Integration (Recommended)
1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click "Deploy site"

#### Option 3: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 📁 Project Structure

```
spotify-clone/
├── src/
│   ├── assets/         # Images, icons, audio files
│   ├── components/     # React components
│   │   ├── AlbumItem.jsx
│   │   ├── Display.jsx
│   │   ├── DisplayAlbum.jsx
│   │   ├── DisplayHome.jsx
│   │   ├── Navbar.jsx
│   │   ├── Player.jsx
│   │   ├── Sidebar.jsx
│   │   └── SongItem.jsx
│   ├── context/        # State management
│   │   └── PlayerContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css       # Global styles & animations
├── index.html
├── netlify.toml        # Netlify config
├── tailwind.config.js
└── package.json
```

## 🎨 Key Enhancements

### Custom Animations
- Fade-in effects for smooth page loads
- Slide-in animations for sidebar
- Scale animations for interactive cards
- Smooth hover transitions

### Player Features
- Real-time progress tracking
- Volume persistence
- Shuffle algorithm
- Repeat functionality
- Auto-play next track

### UI Components
- Glassmorphism cards
- Gradient text effects
- Custom scrollbars
- Responsive navigation
- Dynamic backgrounds

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest new features
- 🔧 Submit pull requests

## 📝 License

This project is for **educational purposes only**. All Spotify branding belongs to Spotify AB.

## 🙏 Acknowledgements

- Design inspired by [Spotify](https://spotify.com)
- Special thanks to GreatStack YouTube Channel
- Built with ❤️ using React and Vite

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with 🎵 by developers, for developers

</div>

