// Middlewares de Validación para la API de Productos (Nivel Avanzado)

function validarNombre(req, res, next) {
    const { nombre } = req.body;
    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            error: "El nombre es obligatorio."
        });
    }
    next();
}

function validarPrecio(req, res, next) {
    const { precio } = req.body;
    if (precio === undefined || typeof precio !== "number" || precio <= 0) {
        return res.status(400).json({
            error: "El precio debe ser un número mayor que cero."
        });
    }
    next();
}

function validarStock(req, res, next) {
    const { stock } = req.body;
    if (stock === undefined || typeof stock !== "number" || stock < 0) {
        return res.status(400).json({
            error: "El stock debe ser un número mayor o igual a cero."
        });
    }
    next();
}

module.exports = {
    validarNombre,
    validarPrecio,
    validarStock
};
