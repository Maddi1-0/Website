const express = require('express');
const mongoose = require('mongoose');
const User = require('./Models/Users');
const Observation = require('./Models/Observation');
const session = require('express-session');
const path = require('path'); // Import path module

const app = express();
app.use(express.static('public'));
const PORT = process.env.PORT || 3000;

// Replace <username>, <password>, and cluster0 with your actual MongoDB Atlas credentials
const USERNAME = encodeURIComponent('root');
const PASSWORD = encodeURIComponent('root');
const CLUSTER_NAME = 'cluster0';
const DATABASE_NAME = 'What3Words';

const MONGO_URI = `mongodb+srv://root:root@cluster0.okw0hsb.mongodb.net/What3Words`;

// Connect to MongoDB using Mongoose
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    // Define routes and database operations here
    app.use((req, res, next) => {
      res.setHeader('Access-Control-Allow-Origin', '*'); // Allow requests from any origin (replace '*' with your client's domain if possible)
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'); // Allow specified HTTP methods
      res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization'); // Allow specified headers
      next();
    });
    app.use(session({
      secret: 'helloworld', // Change this to a random string
      resave: false,
      saveUninitialized: false
    }));
    
    app.use(express.json());
    app.get('/', (req, res) => {
      res.sendFile(path.join(__dirname, 'Login.html')); // Specify the correct path to your HTML file
    });
    app.get('/registration', (req, res) => {
      res.sendFile(path.join(__dirname, 'Registration.html')); // Specify the correct path to your HTML file
    });
    app.get('/observer', (req, res) => {
      res.sendFile(path.join(__dirname, 'ObserverDashboard.html')); // Specify the correct path to your HTML file
    });
    app.get('/support', (req, res) => {
      res.sendFile(path.join(__dirname, 'SupportPersonalDashboard.html')); // Specify the correct path to your HTML file
    });
    app.get('/forgotpassword', (req, res) => {
      res.sendFile(path.join(__dirname, 'ForgotPassword.html')); // Specify the correct path to your HTML file
    });
    

    app.post('/users', async (req, res) => {
      try {
        const newUser = await User.create(req.body);
        console.log("this is req.body", req.body)
        res.status(201).json(newUser);
      } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    app.post('/login', async (req, res) => {
      const { email, password, category } = req.body;
    
      try {
        // Find user by email and password
        const user = await User.findOne({ email, password, category });
    
        if (user) {
          // Store user ID in session
          req.session.userId = user._id;
          console.log(req.session.userId)
    
          // User found, send success response
          res.status(200).json({ message: 'Login successful' });
        } else {
          // User not found, send error response
          res.status(401).json({ error: 'Invalid credentials' });
        }
      } catch (error) {
        // Error occurred, send error response
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    
    app.get('/user/details', async (req, res) => {
      const userId = req.session.userId; // Assuming the user ID is stored in the session
      console.log("this is userId", userId)
      
      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
    
      try {
        // Find user by ID
        const user = await User.findById(userId);
    
        if (user) {
          // If user found, send user details
          res.status(200).json(user);
        } else {
          // If user not found, send error response
          res.status(404).json({ error: 'User not found' });
        }
      } catch (error) {
        // If error occurs, send error response
        console.error('Error fetching user details:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    app.get('/observers/all', async (req, res) => {
      try {
        const observers = await User.find({ category: 'observer' }); // Assuming 'observer' is the category for observers
        res.json(observers);
      } catch (error) {
        console.error('Error fetching observers:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    

    // Example route to get all users
    app.get('/users', async (req, res) => {
      try {
        const users = await User.find();
        res.json(users);
      } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });
    app.post('/observation', async (req, res) => {
      try {
        // Create a new observation document using the data from the request body
        const newObservation = await Observation.create(req.body);
        console.log(newObservation)
        res.status(201).json(newObservation);
      } catch (error) {
        console.error('Error creating observation:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
    });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(error => console.error('Error connecting to MongoDB:', error));
