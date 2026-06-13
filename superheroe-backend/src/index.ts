import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import heroRoutes from './routes/hero.routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de CORS para que el frontend Angular en localhost:4200 pueda acceder
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());

// Middleware de error global
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('❌ Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
    status: err.status || 500
  });
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/heroes', heroRoutes);

// Ruta de prueba
app.get('/health', (req, res) => {
  res.json({ status: 'Backend funcionando correctamente ✅', port: PORT });
});

app.listen(PORT, () => {
  console.log(` 🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(` 📡 CORS habilitado para: http://localhost:4200`);
});
