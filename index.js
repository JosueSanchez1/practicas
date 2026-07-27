const express = require('express');

const calculadora = require('./calculadora');

const app = express();

app.use(express.json());


app.post("/calcular", (req, res) => {

    const { expresion } = req.body;

    if (!expresion) {
        return res.status(400).json({
            mensaje: "Debe enviar una expresión"
        });
    }

    const resultado = calculadora(expresion);

    res.json({
        expresion,
        resultado
    });

});

app.get("/calculos", (req, res) => {

    res.json({
        mensaje: "Calculos guardados"
    });

});


app.listen(3000, () => {

    console.log(
        "Servidor ejecutándose en puerto 3000"
    );

});