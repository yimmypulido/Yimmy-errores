import express from 'express';
import { connectDB } from './config/db.js';

import productRoutes from './routes/product.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json()); 
//anotacion importante siempre se usa el frameword express.json antes de que lea las rutas si no no leera los datos que envias


// Rutas
app.get('/', (req, res) => res.json({ message: 'API de productos funcionando' }));
app.use('/api/products', productRoutes);


// Rutas inexistentes (siempre al final)
app.use((req, res)=> {
  res.status(404).json({ message: `Ruta no encontrada` });
});

// Arranque
await connectDB();

app.listen(PORT, () => {
  console.log(` Servidor en http://localhost:${PORT}`);
});
