const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const peopleRoutes = require('./routes/people');
app.use('/api/people', peopleRoutes);

app.get('/', (req, res) => {
  res.send("API running");
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});