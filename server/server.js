// const express = require('express');
// const dotenv = require('dotenv');

// // Load env vars
// dotenv.config();

// const connectDB = require('./config/db');
// const authRoutes = require('./routes/auth');
// const hotelRoutes = require('./routes/hotels'); // Import hotel routes

// // Connect to database
// connectDB();

// const app = express();

// // Body parser middleware
// app.use(express.json());

// const PORT = process.env.PORT || 3000;

// // Mount routers
// app.use('/api/auth', authRoutes);
// app.use('/api/hotels', hotelRoutes); // Mount hotel routes

// app.listen(PORT, () =>
//   console.log(`Server running on port ${PORT}`)
// );
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // Import the cors package
const bookingRoutes = require('./routes/bookings'); // Import booking routes
// Load env vars
dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const hotelRoutes = require('./routes/hotels');
const path = require('path'); // Import path module
const uploadRoutes = require('./routes/uploadRoutes'); 

// Connect to database
connectDB();

const app = express();

// Enable CORS
app.use(cors()); // Add this line

// Body parser middleware
app.use(express.json());
app.use('/api/upload', uploadRoutes);
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

app.use('/api/bookings', bookingRoutes); // Mount booking routes
const PORT = process.env.PORT || 3000;

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/hotels', hotelRoutes);

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);