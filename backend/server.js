const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


app.use(cors());
app.use(express.json());


const bookRoutes = require('./routes/bookRoutes');
app.use('/api/books', bookRoutes);


mongoose.connect('mongodb://mongo:27017/bookdb')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});