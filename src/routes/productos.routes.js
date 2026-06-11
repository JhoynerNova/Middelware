const express = require('express');
const router = express.Router();
const { validarNombre, validarPrecio, validarStock } = require('../middlewares/validaProductos');

// Simulación de base de datos de productos en memoria
const productos = [];

// Ruta POST /productos
// Aplica los tres middlewares locales secuencialmente antes de llegar al controlador
router.post('/', validarNombre, validarPrecio, validarStock, (req, res) => {
    const { nombre, precio, stock } = req.body;
    
    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        precio,
        stock
    };
    
    productos.push(nuevoProducto);
    
    res.status(201).json({
        mensaje: "Producto creado exitosamente",
        producto: nuevoProducto
    });
});

// Ruta GET /productos (opcional, para verificar)
router.get('/', (req, res) => {
    res.json(productos);
});

module.exports = router;
