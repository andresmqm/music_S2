const express = require('express');

const fs = require('fs');
const app = express();
const cors = require('cors');

app.use(express.json()); // Middleware que transforma de json a objeto js
app.use(cors());

app.listen(3000, console.log("Server is running on port 3000"));


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});
  

//obtencion del repertorio(leer)

app.get('/canciones', (req, res) => {
    const canciones = JSON.parse(fs.readFileSync("canciones.json", "utf-8"));


    res.json(canciones);
});

//para obtener un unico repertorio por id

app.get('/canciones/:id', (req, res) => {
    const {id} = req.params;
    const canciones = JSON.parse(fs.readFileSync("canciones.json", "utf-8"));
    const cancionEncontrada = canciones.find((c) => c.id == id);

    res.json(cancionEncontrada);
});



//obtencion del crear repertorio (crear)
 
app.post('/canciones', (req, res) => {
    
    const todosLasCanciones = JSON.parse(fs.readFileSync("canciones.json", "utf-8"));
    
    let id = todosLasCanciones.length + 1;
    
    const nuevaCancion = {
       id,
       titulo: req.body.titulo,
       artista: req.body.artista,
       tono: req.body.tono
    }

       todosLasCanciones.push(nuevaCancion);


    fs.writeFileSync("canciones.json", JSON.stringify(todosLasCanciones));
    res.json(todosLasCanciones);

});


//Actualizacion del repertorio (actualizar)

app.put('/canciones/:id', (req, res) => {
    const {id} = req.params;
    const {titulo, artista, tono} = req.body;


    const todosLasCanciones = JSON.parse(fs.readFileSync("canciones.json", "utf-8"));
   
    let indice = todosLasCanciones.findIndex((c) => c.id == id);


    let cancionActualizada = {
        id: Number(id), 
        titulo,
        artista,
        tono
    };

    todosLasCanciones[indice] = cancionActualizada;

    fs.writeFileSync("canciones.json", JSON.stringify(todosLasCanciones));

    res.json(cancionActualizada);

});

//Eliminacion del repertorio (eliminar)


app.delete('/canciones/:id', (req, res) => {
    const {id} = req.params;
    const todosLasCanciones = JSON.parse(fs.readFileSync("canciones.json", "utf-8"));

    let indice = todosLasCanciones.findIndex((c) => c.id == id);

    todosLasCanciones.splice(indice, 1/*cuantos elementos a eliminar*/);

    fs.writeFileSync("canciones.json", JSON.stringify(todosLasCanciones));
    res.json(todosLasCanciones);

});
