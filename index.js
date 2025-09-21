import express from 'express';
import mongoose from 'mongoose';
import Product from './models/product.model.js';
import productRoute from './routes/productRoute.js'; // importar el router que creaste

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// usar el router para productos
app.use('/api/products', productRoute);
app.get('/', (req, res) => {
  res.send('Hello from Node API Server update');
});

// conexión a la base de datos y arranque del servidor
mongoose
.connect(
    "mongodb+srv://mpdevlearn_db_user:9gzTn7ZGcBM7fkH5@backenddb.qll1y0v.mongodb.net/Node-API?retryWrites=true&w=majority"
  )
  
  .then(() => {
    console.log('Connected to database!');
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch((error) => {
    console.log('Error connecting to database:', error);
  });