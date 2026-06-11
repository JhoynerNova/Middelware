const express = require('express');
const { servidorActivo, logPeticiones } = require('./middlewares/logMiddleware');
const productosRoutes = require('./routes/productos.routes');
const estudiantesRoutes = require('./routes/estudiantes.routes');
const logsRoutes = require('./routes/logs.routes');

const app = express();
const PORT = 3000;

// Middleware global para parsear JSON en el cuerpo de las peticiones
app.use(express.json());

// Ejercicio 1: Middleware global que muestra "Servidor activo" en consola en cada petición
app.use(servidorActivo);

// Ejercicio 2 & 6: Middleware global que registra método, URL y fecha/hora, guardándolos en un arreglo
app.use(logPeticiones);

// Rutas de la aplicación
app.use('/productos', productosRoutes);
app.use('/estudiantes', estudiantesRoutes);
app.use('/logs', logsRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.json({
        mensaje: "Bienvenido a la API de la Clase 4 - Middlewares",
        endpoints: {
            productos: "POST /productos",
            estudiantes: "GET /estudiantes, POST /estudiantes, PUT /estudiantes/:id, DELETE /estudiantes/:id",
            logs: "GET /logs"
        }
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
