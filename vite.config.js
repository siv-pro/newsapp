import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const apiRoutes = {
  '/news': './api/news.js',
  '/indian-news': './api/indian-news.js',
  '/stock-news': './api/stock-news.js',
  '/stock-search': './api/stock-search.js'
};

function createApiResponseHelpers(res) {
  let statusCode = 200;

  res.status = (code) => {
    statusCode = code;
    res.statusCode = code;
    return res;
  };

  res.json = (payload) => {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json');
    }
    if (!res.statusCode) {
      res.statusCode = statusCode;
    }
    res.end(JSON.stringify(payload));
  };

  return res;
}

async function handleApiRequest(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost');
  let routePath = requestUrl.pathname;

  if (routePath.startsWith('/api')) {
    routePath = routePath.replace(/^\/api/, '');
  }

  const routeFile = apiRoutes[routePath];
  if (!routeFile) {
    return false;
  }

  req.query = Object.fromEntries(requestUrl.searchParams.entries());
  req.method = req.method || 'GET';
  createApiResponseHelpers(res);

  const handlerModule = await import(routeFile);
  const handler = handlerModule.default;

  await handler(req, res);
  return true;
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'vite-local-api',
      configureServer(server) {
        server.middlewares.use('/api', async (req, res, next) => {
          try {
            const handled = await handleApiRequest(req, res);
            if (!handled) {
              next();
            }
          } catch (error) {
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify({ error: error.message || 'Internal API middleware error' }));
          }
        });
      }
    }
  ]
})

