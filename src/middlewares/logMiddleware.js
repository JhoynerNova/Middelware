// Arreglo en memoria para guardar el historial de logs (Ejercicio 6)
const logsHistorial = [];

// Middleware 1: Servidor activo (Ejercicio 1)
const servidorActivo = (req, res, next) => {
    console.log("Servidor activo");
    next();
};

// Middleware 2: Log de peticiones detallado (Ejercicio 2, Actividad 3 y Ejercicio 6)
const logPeticiones = (req, res, next) => {
    const metodo = req.method;
    const url = req.url;
    
    // Obtener la fecha y hora formateada (YYYY-MM-DD HH:MM:SS)
    const ahora = new Date();
    const fecha = ahora.toISOString().split('T')[0];
    const hora = ahora.toTimeString().split(' ')[0].substring(0, 5); // HH:MM
    const fechaHora = `${fecha} ${hora}`;

    const registro = `${metodo} - ${url} - ${fechaHora}`;
    
    // Mostrar en consola
    console.log(registro);

    // Guardar en el arreglo de historial (Ejercicio 6)
    logsHistorial.push({
        metodo,
        url,
        fechaHora,
        registro
    });

    next();
};

module.exports = {
    servidorActivo,
    logPeticiones,
    logsHistorial
};
