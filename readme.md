
## GitHub Repository Structure



```
scribble-board/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   ├── requirements.txt
│   ├── draw_test.html
│   └── README.md
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ScribbleBoard.jsx
│   │   │   └── Toolbar.jsx
│   │   ├── hooks/
│   │   │   └── useWebSocket.js
│   │   ├── styles/
│   │   │   ├── ScribbleBoard.css
│   │   │   └── Toolbar.css
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── .gitignore
├── LICENSE
└── README.md
```




# 🎨 ScribbleBoard - AI-Assisted Collaborative Diagramming Tool

A real-time, web-based whiteboard where multiple users can draw diagrams together, featuring an AI assistant that automatically cleans up messy drawings and aligns elements.

![ScribbleBoard Demo](https://img.shields.io/badge/Status-Ready%20to%20Use-green)
![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![React](https://img.shields.io/badge/React-18.0%2B-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104%2B-green)

## ✨ Features

- **Real-time Collaboration** - Draw with multiple users simultaneously
- **AI-Powered Cleanup** - Transform messy sketches into professional diagrams
- **Multiple Drawing Tools** - Pen, shapes, text, and more
- **WebSocket Based** - Instant updates across all connected clients
- **Room-based** - Create separate drawing rooms for different teams
- **No External Dependencies** - Fake AI included (no API keys needed)

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+
- Modern web browser

### Backend Setup

```bash
# Clone the repository
git clone https://github.com/sumit3162/scribble-board.git
cd scribble-board/backend

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup

```bash
# In a new terminal
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

### Quick Demo
For a quick test, just run the backend and open `backend/draw_test.html` in your browser!

## 📖 Usage

1. **Start the backend** on `http://localhost:8000`
2. **Open the frontend** on `http://localhost:3000` or use the HTML demo
3. **Draw** on the canvas with your mouse
4. **Click "AI Cleanup"** to transform your sketch into a clean diagram
5. **Open multiple tabs** to test real-time collaboration

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **WebSockets** - Real-time communication
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend
- **React** - User interface
- **HTML5 Canvas** - Drawing surface
- **WebSocket API** - Real-time updates
- **CSS3** - Styling and animations

### AI Features
- **Fake AI Engine** - No external API dependencies
- **Smart Layout** - Automatic element alignment
- **Theme System** - Multiple color schemes

## 📁 Project Structure

```
scribble-board/
├── backend/           # FastAPI server
│   ├── app/          # Application code
│   ├── requirements.txt
│   └── draw_test.html # Simple demo
├── frontend/         # React application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── hooks/     # Custom React hooks
│   │   └── styles/    # CSS files
│   └── package.json
└── README.md
```

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API status and info |
| `GET` | `/health` | Health check |
| `POST` | `/api/cleanup` | AI diagram cleanup |
| `WS` | `/ws/{room_id}` | WebSocket for real-time drawing |

## 🔧 Development

### Adding New Drawing Tools
1. Add tool definition in `frontend/src/components/Toolbar.jsx`
2. Implement drawing logic in `frontend/src/components/ScribbleBoard.jsx`
3. Add server-side handling in `backend/app/main.py`

### Customizing AI Output
Modify the `FakeAICleaner` class in `backend/app/main.py` to change the generated diagrams.

## 🤝 Contributing

We welcome contributions! Please feel free to submit pull requests or open issues for bugs and feature requests.

### Development Setup
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with FastAPI and React
- Real-time collaboration powered by WebSockets
- Inspired by modern diagramming tools like Excalidraw and Miro

---

**Ready to draw?** 🎨 Get started with the [Quick Start](#quick-start) guide above!
```

## 2. Backend Files

**backend/requirements.txt:**
```
fastapi==0.104.1
uvicorn==0.24.0
websockets==12.0
python-multipart==0.0.6
pillow==10.1.0
python-dotenv==1.0.0
```

**backend/app/main.py** (use the fixed version I provided earlier)

**backend/draw_test.html** (use the HTML file I provided)

**backend/README.md:**
```markdown
# Backend - ScribbleBoard API

FastAPI backend providing real-time collaboration and AI diagram cleanup.

## Features
- WebSocket-based real-time drawing
- AI-powered diagram cleanup
- Room-based collaboration
- RESTful API endpoints

## Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

## API Documentation
Once running, visit `http://localhost:8000/docs` for interactive API documentation.

## Testing
Open `draw_test.html` in your browser for a quick demo.
```

## 3. Frontend Files

**frontend/package.json:**
```json
{
  "name": "scribble-board-frontend",
  "version": "1.0.0",
  "description": "Frontend for ScribbleBoard - Collaborative drawing app",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

**frontend/README.md:**
```markdown
# Frontend - ScribbleBoard

React frontend for the collaborative drawing application.

## Features
- Real-time canvas drawing
- Multiple drawing tools
- Color picker and brush size control
- AI cleanup integration

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`
```

## 4. Configuration Files

**.gitignore:**
```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.lock-wscript

# Environment
.env
.venv
env/
venv/
ENV/
env.bak/
venv.bak/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
```

**LICENSE:**
MIT License

Copyright (c) 2024 ScribbleBoard

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 5. GitHub Upload Commands

```bash
# Initialize git repository
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: ScribbleBoard - AI-assisted collaborative diagramming tool"

# Create GitHub repository first, then:
git remote add origin https://github.com/sumit3162/scribble-board.git
git branch -M main
git push -u origin main
```


## 7. GitHub Repository Description

Use this description for your GitHub repo:
```
🎨 ScribbleBoard - Real-time collaborative diagramming tool with AI cleanup. Draw together and let AI transform your sketches into professional diagrams instantly.
```

## Tags for GitHub:
`python`, `react`, `fastapi`, `websocket`, `collaboration`, `drawing`, `ai`, `diagram`, `real-time`

This setup gives you a professional GitHub repository that's ready to share! The README includes badges, clear installation instructions, feature overview, and everything needed for others to understand and use your project.