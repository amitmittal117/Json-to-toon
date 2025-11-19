# JSON ↔ TOON Converter

A modern, full-stack web application for converting between JSON and TOON data formats with a beautiful React UI and FastAPI backend.

## Overview

**JSON ↔ TOON Converter** is a bidirectional converter that transforms compact TOON format into readable JSON and vice versa. TOON is a space-efficient data format that typically saves 40-50% storage compared to JSON.

- **Frontend**: React 19 with Ant Design 5, Tailwind CSS, and Vite
- **Backend**: FastAPI 0.104 with automatic Swagger documentation
- **Conversion**: Bidirectional JSON ↔ TOON using the `python-toon` library
- **Deployment Ready**: CORS enabled, production builds supported

## Quick Start

### Prerequisites
- **Node.js** 16+ with npm
- **Python** 3.9+
- **Git** (optional)

### 1. Backend Setup

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Expected output: `Uvicorn running on http://0.0.0.0:8000`

### 2. Frontend Setup (New Terminal)

```powershell
cd frontend
npm install
npm run dev
```

Expected output: `Local: http://localhost:5173`

### 3. Access the Application

- **Web App**: http://localhost:5173
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000

## Project Structure

```
Json-to-toon/
├── README.md                 # This file
├── SETUP.txt                 # Quick setup notes
│
├── backend/
│   ├── main.py              # FastAPI application server
│   ├── converter.py         # Conversion logic layer
│   ├── requirements.txt      # Python dependencies
│   └── __pycache__/         # Python cache (ignore)
│
└── frontend/
    ├── package.json         # Node dependencies
    ├── vite.config.js       # Vite configuration
    ├── eslint.config.js     # ESLint rules
    ├── index.html           # HTML entry point
    ├── public/              # Static assets
    └── src/
        ├── main.jsx         # React entry point
        ├── App.jsx          # Main app component
        ├── App.css          # Global styles
        ├── index.css        # CSS resets
        └── components/
            └── Navbar.jsx   # Header/Footer component
```

## Features

### Frontend Features
- ✅ **Split-Screen Editor**: Side-by-side input/output panels
- ✅ **Mode Switching**: Toggle between JSON→TOON and TOON→JSON
- ✅ **One-Click Conversion**: Convert button with loading state
- ✅ **Swap Direction**: Reverse conversion with single click
- ✅ **Copy to Clipboard**: Quick copy buttons for input/output
- ✅ **Pre-loaded Sample**: Example data ready to convert
- ✅ **Real-time Validation**: Instant feedback on invalid data
- ✅ **Responsive Design**: Works on desktop, tablet, mobile
- ✅ **Beautiful UI**: Ant Design components + Tailwind CSS
- ✅ **Error Handling**: User-friendly error messages

### Backend Features
- ✅ **RESTful API**: Clean, intuitive endpoints
- ✅ **Swagger UI**: Interactive API documentation at `/docs`
- ✅ **Error Handling**: Comprehensive error responses
- ✅ **CORS Enabled**: Cross-origin requests allowed
- ✅ **Type Validation**: Pydantic models for request/response
- ✅ **Health Check**: Status endpoint for monitoring
- ✅ **Production Ready**: Configured for deployment

## API Endpoints

| Endpoint | Method | Request | Response | Description |
|----------|--------|---------|----------|-------------|
| `/` | GET | - | JSON | Health check & status |
| `/api/json-to-toon` | POST | `{"data": {...}}` | Text | Convert JSON to TOON |
| `/api/toon-to-json` | POST | `{"toon": "..."}` | JSON | Convert TOON to JSON |
| `/docs` | GET | - | HTML | Swagger UI (interactive) |
| `/redoc` | GET | - | HTML | ReDoc API documentation |

### API Examples

#### JSON to TOON
```bash
curl -X POST http://localhost:8000/api/json-to-toon \
  -H "Content-Type: application/json" \
  -d '{"data":{"name":"John","age":30}}'

# Response (text/plain):
# {name:"John",age:30}
```

#### TOON to JSON
```bash
curl -X POST http://localhost:8000/api/toon-to-json \
  -H "Content-Type: application/json" \
  -d '{"toon":"{name:\"John\",age:30}"}'

# Response (JSON):
# {
#   "name": "John",
#   "age": 30
# }
```

## Code Architecture

### Backend (`converter.py`)

The `converter.py` module provides two main functions:

```python
def json_to_toon(data: dict | list) -> str
```
Converts Python dict/list to TOON string format. Uses the `python-toon` library's `encode()` function.

```python
def toon_to_json(toon_str: str) -> str
```
Converts TOON string to formatted JSON string. First attempts to parse as JSON (for user convenience), then decodes as TOON.

### Frontend (`App.jsx`)

Main application component with:
- **State Management**: Input, output, mode, loading state
- **API Integration**: Fetch calls to backend endpoints
- **UI Components**: Ant Design inputs, buttons, messages
- **Error Handling**: Try-catch with user feedback
- **Conversion Logic**: Separate handlers for each direction

### Navbar Component (`components/Navbar.jsx`)

Provides:
- Fixed header with app title
- Fixed footer with version/tech stack info
- Styling with Tailwind CSS

## Tech Stack

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| React | 19.2.0 | UI framework |
| Vite | 7.2.2 | Build tool & dev server |
| Ant Design | 5.11.0 | UI components |
| Tailwind CSS | 4.1.17 | Styling |
| ESLint | 9.39.1 | Code linting |

### Backend
| Package | Version | Purpose |
|---------|---------|---------|
| FastAPI | 0.104.1 | Web framework |
| Uvicorn | 0.24.0 | ASGI server |
| Pydantic | 2.5.0 | Data validation |
| python-toon | 0.1.3 | TOON encoding/decoding |
| python-multipart | 0.0.6 | Form data handling |

## Commands Reference

### Backend Commands

```powershell
# Activate virtual environment
venv\Scripts\activate

# Deactivate virtual environment
deactivate

# Install dependencies
pip install -r requirements.txt

# Add new dependency
pip install package-name
pip freeze > requirements.txt

# Run development server
python main.py

# Run with custom port
python -c "import uvicorn; uvicorn.run('main:app', host='0.0.0.0', port=8001)"
```

### Frontend Commands

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Start on custom port
npm run dev -- --port 5174

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Check for unused imports
npm run lint -- --fix
```

## Usage Guide

### Using the Web Interface

1. **Open http://localhost:5173** in your browser
2. **Sample data is pre-loaded** in the input panel
3. **Select conversion mode**:
   - `JSON → TOON`: Convert JSON to compact TOON format
   - `TOON → JSON`: Convert TOON back to readable JSON
4. **Paste your data** in the input panel (or use the sample)
5. **Click "Convert"** to process
6. **View output** in the right panel
7. **Copy output** or **Swap Direction** to reverse conversion

### Using the API

Access **http://localhost:8000/docs** for interactive Swagger UI:
1. Click on an endpoint to expand it
2. Click "Try it out"
3. Enter request data in the request body
4. Click "Execute"
5. View response and status code

## What is TOON?

TOON is a compact, space-efficient data format designed as a JSON alternative:

### Advantages
- **Saves 40-50% space**: Removes unnecessary quotes and brackets
- **Still readable**: Clear structure with minimal syntax
- **Type-safe**: Preserves data types (strings, numbers, booleans)
- **Compact arrays**: Special syntax for arrays of objects

### Comparison

**Simple Object:**
```
JSON:  {"name":"John","age":30,"active":true}
TOON:  {name:"John",age:30,active:true}
```

**Array of Objects:**
```
JSON:  [{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]

TOON:  [2]{id,name}:
       1,"Alice"
       2,"Bob"
```

**Complex Nested:**
```
JSON:  {"users":[{"id":1,"name":"Alice","role":"admin"}]}

TOON:  {users[1]{id,name,role}:
         1,"Alice","admin"}
```

## Configuration

### Change Backend Port

Edit `backend/main.py` (last line):
```python
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)  # Change 8000 to 8001
```

### Change Frontend Port

Run:
```powershell
npm run dev -- --port 5174
```

Or edit `frontend/vite.config.js`.

### Environment Variables

Create `.env` in `frontend/` (optional):
```
VITE_API_BASE_URL=http://localhost:8000/api
```

Then update `App.jsx`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'
```

## Troubleshooting

### Backend Issues

| Problem | Solution |
|---------|----------|
| `ModuleNotFoundError: No module named 'fastapi'` | Run: `venv\Scripts\activate` then `pip install -r requirements.txt` |
| `Address already in use` (port 8000) | Change port in main.py or run: `netstat -ano \| findstr :8000` |
| `No module named 'toon'` | Install: `pip install python-toon` |
| Backend not responding | Check terminal shows `Uvicorn running on...` |
| CORS errors in browser | Already enabled with `allow_origins=["*"]` in main.py |

### Frontend Issues

| Problem | Solution |
|---------|----------|
| `npm: command not found` | Install Node.js from nodejs.org, restart terminal |
| `Cannot reach backend` | Ensure backend is running on port 8000, check URL in App.jsx |
| `Port 5173 in use` | Run: `npm run dev -- --port 5174` |
| Build fails | Run: `npm install` then `npm run build` |
| Module not found errors | Delete `node_modules/` and `.vite/`, run `npm install` |

### Conversion Issues

| Problem | Solution |
|---------|----------|
| `Invalid JSON input` | Check JSON syntax with https://jsonlint.com |
| `Invalid TOON format` | Verify TOON syntax or paste valid JSON |
| `Empty input error` | Ensure input field is not empty |
| Output is blank | Check browser console (F12) for error messages |

## Production Deployment

### Frontend Build

```powershell
cd frontend
npm run build
```

Creates optimized `dist/` folder. Deploy this to:
- **Netlify**: Drag & drop `dist/` folder
- **Vercel**: Connect git repo
- **GitHub Pages**: Push `dist/` to `gh-pages` branch
- **Traditional Server**: Upload `dist/` to web server

### Backend Deployment

#### Option 1: Heroku

```powershell
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

#### Option 2: Docker

Create `Dockerfile`:
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build & run:
```powershell
docker build -t json-to-toon .
docker run -p 8000:8000 json-to-toon
```

#### Option 3: PythonAnywhere / Render

1. Push code to GitHub
2. Connect repository
3. Set start command: `uvicorn main:app`
4. Deploy

## Development

### Adding Features

1. **Backend**: Edit `converter.py` for logic, `main.py` for endpoints
2. **Frontend**: Edit `App.jsx` for features, `Navbar.jsx` for header
3. **Styling**: Modify `App.css` or add Tailwind classes
4. **Test API**: Use `http://localhost:8000/docs` Swagger UI

### Code Style

- **Python**: PEP 8 compliant, documented with docstrings
- **JavaScript**: ESLint enforced, use Prettier for formatting
- **Components**: Functional React components with hooks

### Testing

**Manual Testing:**
1. Use the web UI at `http://localhost:5173`
2. Test with sample data provided
3. Test API via `http://localhost:8000/docs`
4. Check browser console (F12) for errors

## Version History

### v2.0.0 (Current)
- FastAPI backend with Swagger docs
- React 19 + Vite + Ant Design frontend
- Bidirectional conversion
- Production-ready

## Support & Debugging

### Common Debugging Steps

1. **Check Backend Status**:
   ```powershell
   curl http://localhost:8000
   ```

2. **Check Frontend Console** (F12 → Console tab):
   - Look for network errors
   - Check API response status

3. **Check Backend Logs**:
   - Look at terminal running `python main.py`
   - Check for error messages

4. **Test API Directly**:
   - Visit `http://localhost:8000/docs`
   - Try endpoint with test data

### Getting Help

- **API Docs**: http://localhost:8000/docs
- **Browser Console**: F12 in browser
- **Backend Terminal**: Where you ran `python main.py`
- **Check Requirements**: Ensure all dependencies installed

## License

This project is provided as-is for educational and commercial use.

## Summary

This is a complete, production-ready JSON ↔ TOON converter application:

✅ **Frontend**: React UI with sample data, real-time validation, copy functionality
✅ **Backend**: FastAPI REST API with Swagger documentation
✅ **Features**: Bidirectional conversion, error handling, CORS enabled
✅ **Deployment**: Ready for production with build scripts
✅ **Documentation**: Complete API docs and troubleshooting guide

**Get started**: Follow the "Quick Start" section above and you're ready to convert!
