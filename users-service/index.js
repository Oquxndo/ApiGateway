const express = require('express');
require('dotenv').config();
const axios = require('axios');

const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes'); 

const app = express();
const Productos = process.env.URL_PRODUCTS;

const apiProductos = axios.create({
  baseURL: Productos,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 5000
});

app.get('/productos-desde-usuario', async (req, res) => {
  try {
    const response = await apiProductos.get('/productos');
    res.json(response.data);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

app.get('/usuario/:id/productos', async (req, res) => {
  const { id } = req.params;
  try {

    const response = await apiProductos.get(`/productos/usuario/${id}`);
    res.json(response.data);

  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});


const port = 3001;

app.use(express.json());

app.use('/usuarios', userRoutes);
const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida.');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados con la base de datos.');

    app.listen(port, () => {
      console.log(`Users Service escuchando en http://localhost:${port}`);
    });

  } catch (error) {
    console.error('Error al sincronizar la base de datos:', error);
  }
};

syncDatabase();
