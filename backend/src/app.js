const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

app.get('/', (req, res) => {
  res.send('Bienvenue à l’Atelier Du Savoir !');
});

app.use('/api', routes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Serveur backend lancé sur le port ${PORT}`);
});

app.use(errorHandler); 