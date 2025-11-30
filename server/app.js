require('dotenv').config();
const express = require('express');
const cors = require('cors');
const analyzeRoute = require('./routes/analyze');
const app = express();
const grammarcheckRoute = require('./routes/grammercheck');
const spellCheckRoute = require('./routes/spellCheck');
const PORT = process.env.PORT || 8000;


// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/analyze", analyzeRoute);
app.use("/api/grammercheck", grammarcheckRoute);
app.use("/api/spellcheck", spellCheckRoute);


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});