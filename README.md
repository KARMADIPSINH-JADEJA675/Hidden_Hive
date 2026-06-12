# 🗺️ HiddenHive - Discover Gujarat's Hidden Gems

A modern, interactive travel guide web application for discovering popular destinations and hidden places across Gujarat, India. Built with Node.js, Express, MySQL, and featuring AI-powered trip planning and destination scanning.

![GitHub](https://img.shields.io/badge/github-HiddenHive-blue?logo=github)
![License](https://img.shields.io/badge/license-ISC-green)
![Node.js](https://img.shields.io/badge/node.js-v14%2B-green)

## ✨ Features

- 🎯 **Destination Explorer** - Browse popular and hidden places across Gujarat
- 🏙️ **City Guides** - Detailed guides for major cities (Ahmedabad, Surat, Vadodara, Bhuj, Junagadh, Dwarka)
- 🗺️ **Interactive Map** - Visual map showing all destinations and attractions
- 🤖 **AI Trip Planner** - Intelligent trip planning powered by AI
- 🔍 **AI Scanner** - Discover hidden destinations using AI analysis
- ➕ **User Contributions** - Community-driven: add new places and hidden gems
- 📱 **Responsive Design** - Mobile-friendly interface with modern UI

## 🏗️ Project Structure

```
HiddenHive/
├── index.html                 # Main landing page
├── map.html                   # Interactive map view
├── ai-planner.html            # AI-powered trip planner
├── ai-scanner.html            # AI destination scanner
├── admin.html                 # Admin panel
├── add-place.js               # Backend: Add new places
├── server.js                  # Express.js backend server
├── setup_db.js                # Database initialization script
├── config.js                  # API configuration
├── styles.css                 # Global styles
├── script.js                  # Frontend logic
├── package.json               # Node.js dependencies
├── .env                       # Environment variables (not in repo)
├── assets/
│   └── images/
│       ├── cities/            # City images
│       ├── destinations/      # Destination images by city
│       ├── explore/           # Exploration section images
│       ├── hero/              # Hero section backgrounds
│       └── sou-attractions/   # Statue of Unity attractions
└── [City HTML files]
    ├── ahmedabad.html
    ├── bhuj.html
    ├── junagadh.html
    ├── surat.html
    ├── vadodara.html
    └── ...more destinations
```

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- Responsive design
- Modern UI/UX patterns

**Backend:**
- Node.js + Express.js
- MySQL database
- RESTful API architecture

**Libraries & Tools:**
- Axios - HTTP client
- CORS - Cross-origin requests
- Body-parser - Request parsing
- dotenv - Environment management

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/KARMADIPSINH-JADEJA675/Hidden_Hive.git
   cd Hidden_Hive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=hiddenhive
   NODE_ENV=development
   ```

4. **Initialize the database**
   ```bash
   node setup_db.js
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Access the application**
   - Local: `http://localhost:3000`
   - Frontend will connect to the backend automatically via config.js

## 📖 Usage

### Main Features

**Explore Destinations**
- Visit the homepage to browse featured locations
- Click on any destination card to view detailed information
- Explore by city or theme

**Use the Map**
- View all destinations on an interactive map
- Filter by location type or city
- Get directions and distance information

**AI Trip Planner**
- Navigate to "AI Planner" section
- Answer questions about your preferences
- Get personalized trip recommendations

**AI Scanner**
- Use the "AI Scanner" to discover hidden gems
- Get AI-powered destination suggestions
- Learn about lesser-known attractions

**Add a Place**
- Click "Add a Place" button
- Contribute new destinations to the community
- Share hidden gems you've discovered

## 🔧 Configuration

### API Configuration (config.js)
```javascript
// Local development
const API_BASE_URL = 'http://localhost:3000';

// Production (update with your Render/Railway backend URL)
const API_BASE_URL = 'https://your-backend-app-name.onrender.com';
```

### Database Setup
Edit connection details in `setup_db.js` and `server.js`:
```javascript
const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});
```

## 📝 Supported Destinations

**Cities:**
- Ahmedabad (with attractions)
- Bhuj (with attractions)
- Junagadh (with attractions)
- Surat (with attractions)
- Vadodara (with attractions)
- Dwarka
- Somnath

**Special Attractions:**
- Statue of Unity
- Rann of Kutch
- Butterfly Garden
- Arogya Van
- Valley of Flowers

## 🌐 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the dist folder
```

### Backend (Render/Railway)
1. Push your code to GitHub
2. Connect your repository to Render
3. Set environment variables in deployment dashboard
4. Deploy

### Database
- Use MySQL hosting service (Amazon RDS, PlanetScale, etc.)
- Update `.env` with database credentials

## 📦 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/destinations` | Get all destinations |
| GET | `/api/destinations/:id` | Get specific destination |
| POST | `/api/destinations` | Add new destination |
| GET | `/api/cities` | Get all cities |
| GET | `/api/hidden-gems` | Get hidden places |
| POST | `/api/recommendations` | Get AI recommendations |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contributing Guidelines
- Add new destinations with complete information
- Include high-quality images
- Test all features before submitting
- Update documentation if needed

## 📄 Environment Variables

Create a `.env` file with:

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hiddenhive

# API Configuration
API_URL=http://localhost:3000
```

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
# Use a different port
PORT=3001 npm start
```

**Database connection error:**
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database exists

**CORS errors:**
- Check `config.js` for correct API URL
- Verify backend CORS configuration

**Images not loading:**
- Ensure `assets` folder structure is correct
- Check image file paths in HTML

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Axios Documentation](https://axios-http.com/)

## 📧 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing issues for solutions
- Contact the maintainers

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 👤 Author

**KARMADIPSINH JADEJA**
- GitHub: [@KARMADIPSINH-JADEJA675](https://github.com/KARMADIPSINH-JADEJA675)

## 🙏 Acknowledgments

- Gujarat Tourism Board
- Community contributors
- All travelers and explorers who share their favorite places

---

**Made with ❤️ for Gujarat's Travel Enthusiasts**

Happy exploring! 🌍✨
