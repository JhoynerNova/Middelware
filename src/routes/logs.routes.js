const express = require('express');
const router = express.Router();
const { logsHistorial } = require('../middlewares/logMiddleware');

// GET /logs - Mostrar historial de todas las peticiones registradas
router.get('/', (req, res) => {
    res.json({
        totalLogs: logsHistorial.length,
        logs: logsHistorial
    });
});

module.exports = router;
