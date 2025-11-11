# Installation Guide - SoW Verification Demo

## Prerequisites

- **Node.js**: Version 20.0.0 or higher
- **npm**: Version 10.0.0 or higher
- **Operating System**: macOS, Linux, or Windows with WSL

Check your versions:
```bash
node --version  # Should be v20.0.0 or higher
npm --version   # Should be v10.0.0 or higher
```

## Step-by-Step Installation

### 1. Clone or Navigate to Project Directory

```bash
cd /path/to/SoW
```

### 2. Install Dependencies

The project uses npm workspaces. Install all dependencies with:

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install orchestrator dependencies
cd ../orchestrator
npm install

# Return to root
cd ..
```

Or use the convenience script:
```bash
npm run install:all
```

### 3. Configure Environment (Optional)

The demo works without configuration using mock data. To use real watsonx.ai:

```bash
# Copy example environment file
cp orchestrator/.env.example orchestrator/.env

# Edit the file with your credentials
nano orchestrator/.env
```

Required variables for watsonx.ai integration:
```env
WATSONX_API_KEY=your_api_key_here
WATSONX_PROJECT_ID=your_project_id_here
WATSONX_URL=https://us-south.ml.cloud.ibm.com
```

### 4. Verify Installation

Check that all dependencies are installed:

```bash
# Check frontend
cd frontend && npm list --depth=0

# Check orchestrator
cd ../orchestrator && npm list --depth=0
```

## Running the Demo

### Option 1: Run Both Services Together (Recommended)

From the root directory:
```bash
npm run dev
```

This starts:
- Frontend on http://localhost:3000
- Orchestrator on http://localhost:4000

### Option 2: Run Services Separately

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 2 - Orchestrator:**
```bash
cd orchestrator
npm run dev
```

### Option 3: Production Build

```bash
# Build both services
npm run build

# Start in production mode
cd orchestrator && npm start
```

## Verification

### 1. Check Services are Running

**Frontend:**
Open http://localhost:3000 in your browser. You should see the SoW Verification Dashboard.

**Orchestrator:**
```bash
curl http://localhost:4000/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "service": "SoW Verification Orchestrator",
  "version": "1.0.0"
}
```

### 2. Test the Demo

1. Navigate to http://localhost:3000
2. Click "New Case" or go to Upload page
3. The form should be pre-filled with demo data
4. Upload or use mock documents
5. Click "Auto-Classify Documents"
6. Click "Create Case & Start Verification"
7. Watch the verification process
8. Review the generated report

## Troubleshooting

### Port Already in Use

If ports 3000 or 4000 are already in use:

**Change Frontend Port:**
Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3001,  // Change to available port
  // ...
}
```

**Change Orchestrator Port:**
Edit `orchestrator/.env`:
```env
PORT=4001  # Change to available port
```

### Module Not Found Errors

If you see module errors:
```bash
# Clear node_modules and reinstall
rm -rf node_modules frontend/node_modules orchestrator/node_modules
npm run install:all
```

### Permission Errors

On macOS/Linux, if you encounter permission errors:
```bash
# Fix npm permissions
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

### Logs Directory Error

If the orchestrator fails to start due to logs directory:
```bash
mkdir -p orchestrator/logs
```

### React/Vite Build Errors

Clear Vite cache:
```bash
cd frontend
rm -rf node_modules/.vite
npm run dev
```

## Development Mode Features

When running in development mode (`npm run dev`):

- **Hot Reload**: Frontend automatically reloads on file changes
- **Auto Restart**: Orchestrator restarts on file changes (via nodemon)
- **Detailed Logging**: Console logs show all agent activities
- **Mock Data**: Uses synthetic data, no external APIs required

## Production Deployment

For production deployment, additional steps are required:

1. **Database Setup**: Replace in-memory storage with PostgreSQL
2. **Environment Variables**: Set all production credentials
3. **Build Assets**: Run `npm run build`
4. **Process Manager**: Use PM2 or similar for process management
5. **Reverse Proxy**: Configure nginx or similar
6. **SSL Certificates**: Enable HTTPS
7. **Monitoring**: Set up logging and monitoring

See `README.md` for more details on production deployment.

## Getting Help

If you encounter issues:

1. Check the logs in `orchestrator/logs/`
2. Review browser console for frontend errors
3. Verify all dependencies are installed correctly
4. Ensure Node.js version is 20.0.0 or higher
5. Check that ports 3000 and 4000 are available

## Next Steps

Once installation is complete:

1. Read `README.md` for project overview
2. Review `DEMO_GUIDE.md` for presentation instructions
3. Explore the code in `agents/` to understand agent implementations
4. Check `prompts/` for watsonx.ai prompt templates
5. Review `governance/routing_policy.yaml` for routing rules

---

**Note**: This is a demonstration project. All data is synthetic and for illustration purposes only.