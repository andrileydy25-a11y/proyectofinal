const express = require('express');
const { engine } = require('express-handlebars');
const app = express();

// configuracion de handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

// ruta principal
app.get('/', (req, res) => {
    res.render('home');
});

// encender servidor
app.listen(3000, () => {
    console.log('servidor listo en http://localhost:3000');
});
