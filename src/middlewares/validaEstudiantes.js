// Middlewares de Validación para la API de Estudiantes (Proyecto Integrador)

function validarNombreEstudiante(req, res, next) {
    const { nombre } = req.body;
    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            error: "El nombre es obligatorio y no puede estar vacío."
        });
    }
    next();
}

function validarCorreoEstudiante(req, res, next) {
    const { correo } = req.body;
    if (!correo || correo.trim() === "") {
        return res.status(400).json({
            error: "El correo es obligatorio y no puede estar vacío."
        });
    }
    // Opcional: Validación básica de formato de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
        return res.status(400).json({
            error: "El formato del correo electrónico no es válido."
        });
    }
    next();
}

function validarEdadEstudiante(req, res, next) {
    const { edad } = req.body;
    if (edad === undefined) {
        return res.status(400).json({
            error: "La edad es obligatoria."
        });
    }
    if (typeof edad !== "number" || edad < 18) {
        return res.status(400).json({
            error: "La edad debe ser un número y mayor o igual a 18 años."
        });
    }
    next();
}

module.exports = {
    validarNombreEstudiante,
    validarCorreoEstudiante,
    validarEdadEstudiante
};
