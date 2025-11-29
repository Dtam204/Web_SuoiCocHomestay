const express = require('express');
const cors = require('cors');
require('dotenv').config();


const authRoutes = require('./routes/authRoutes');
const roomBookingRoutes = require('./routes/roomBooking'); // CRUD booking
const foodRoutes = require('./routes/food');
const bookingRequestRoutes = require('./routes/bookingRequest');
const feedbackRoutes = require("./routes/feedback");
const contactRoutes = require("./routes/contact");

const app = express();
const port = 5000;



app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.use(express.json());


app.use('/auth', authRoutes); 
app.use('/api/room-booking', roomBookingRoutes); 
app.use('/api/booking-requests', bookingRequestRoutes);
app.use('/api/foods', foodRoutes);
app.use("/api/feedbacks", feedbackRoutes);
app.use("/api/contacts", contactRoutes);




app.get('/', (req, res) => {
  res.send('Server is running');
});


app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
