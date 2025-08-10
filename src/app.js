const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());

// Routes
const schoolsRoutes = require('./routes/schools');
app.use('/api', schoolsRoutes);

// Health check
app.get('/', (req, res) => res.send('School API running'));

// Error handler
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
