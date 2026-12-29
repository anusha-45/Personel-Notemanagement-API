const express = require('express');
const app = new express();

const noteRoutes = require('./routes/noteRoutes');
app.use('/note', noteRoutes);

app.listen(3000, () => {
  console.log("server is running on port 3000");
});