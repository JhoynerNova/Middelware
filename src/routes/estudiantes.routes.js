const express = require('express');
const router = express.Router();
const { 
    validarNombreEstudiante, 
    validarCorreoEstudiante, 
    validarEdadEstudiante 
} = require('../middlewares/validaEstudiantes');

// Base de datos en memoria para estudiantes
let estudiantes = [
    { id: 1, nombre: "Juan Pérez", correo: "juan@example.com", edad: 20 },
    { id: 2, nombre: "María López", correo: "maria@example.com", edad: 22 }
];

// GET /estudiantes - Obtener todos los estudiantes
router.get('/', (req, res) => {
    res.json(estudiantes);
});

// POST /estudiantes - Crear un estudiante
router.post('/', validarNombreEstudiante, validarCorreoEstudiante, validarEdadEstudiante, (req, res) => {
    const { nombre, correo, edad } = req.body;
    
    const nuevoEstudiante = {
        id: estudiantes.length > 0 ? estudiantes[estudiantes.length - 1].id + 1 : 1,
        nombre,
        correo,
        edad
    };
    
    estudiantes.push(nuevoEstudiante);
    
    res.status(201).json({
        mensaje: "Estudiante creado exitosamente",
        estudiante: nuevoEstudiante
    });
});

// PUT /estudiantes/:id - Actualizar un estudiante
router.put('/:id', validarNombreEstudiante, validarCorreoEstudiante, validarEdadEstudiante, (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, correo, edad } = req.body;
    
    const indice = estudiantes.findIndex(e => e.id === id);
    
    if (indice === -1) {
        return res.status(404).json({
            error: "Estudiante no encontrado"
        });
    }
    
    estudiantes[indice] = {
        id,
        nombre,
        correo,
        edad
    };
    
    res.json({
        mensaje: "Estudiante actualizado exitosamente",
        estudiante: estudiantes[indice]
    });
});

// DELETE /estudiantes/:id - Eliminar un estudiante
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const indice = estudiantes.findIndex(e => e.id === id);
    
    if (indice === -1) {
        return res.status(404).json({
            error: "Estudiante no encontrado"
        });
    }
    
    const eliminado = estudiantes.splice(indice, 1);
    
    res.json({
        mensaje: "Estudiante eliminado exitosamente",
        estudiante: eliminado[0]
    });
});

module.exports = router;
