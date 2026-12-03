
const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = 3030;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Load JSON data
const reviews_data = JSON.parse(
    fs.readFileSync('data/reviews.json', 'utf8')
);

const dealerships_data = JSON.parse(
    fs.readFileSync('data/dealerships.json', 'utf8')
);

// Import Models
const Reviews = require('./review');
const Dealerships = require('./dealership');

// Initialize Database
async function initializeDatabase() {
    try {
        const reviewCount = await Reviews.countDocuments();

        if (reviewCount === 0) {
            await Reviews.insertMany(reviews_data.reviews);
            console.log('Initial reviews inserted');
        }

        const dealershipCount = await Dealerships.countDocuments();

        if (dealershipCount === 0) {
            await Dealerships.insertMany(dealerships_data.dealerships);
            console.log('Initial dealerships inserted');
        }

        console.log('Database initialized successfully');

    } catch (error) {
        console.error('Database initialization error:', error);
        throw error;
    }
}

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the Mongoose API');
});

// Fetch All Reviews
app.get('/fetchReviews', async (req, res) => {
    try {
        const reviews = await Reviews.find();
        res.status(200).json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error fetching reviews'
        });
    }
});

// Fetch Reviews By Dealer ID
app.get('/fetchReviews/dealer/:id', async (req, res) => {
    try {
        const dealerId = parseInt(req.params.id, 10);

        if (Number.isNaN(dealerId)) {
            return res.status(400).json({
                error: 'Invalid dealer ID'
            });
        }

        const reviews = await Reviews.find({
            dealership: dealerId
        });

        res.status(200).json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error fetching reviews for dealer'
        });
    }
});

// Fetch All Dealerships
app.get('/fetchDealers', async (req, res) => {
    try {
        const dealerships = await Dealerships.find();
        res.status(200).json(dealerships);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error fetching dealerships'
        });
    }
});

// Fetch Dealerships By State
app.get('/fetchDealers/:state', async (req, res) => {
    try {
        const stateName = req.params.state;

        const dealerships = await Dealerships.find({
            state: stateName
        });

        res.status(200).json(dealerships);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error fetching dealerships by state'
        });
    }
});

// Fetch Dealership By ID
app.get('/fetchDealer/:id', async (req, res) => {
    try {
        const dealerId = parseInt(req.params.id, 10);

        if (Number.isNaN(dealerId)) {
            return res.status(400).json({
                error: 'Invalid dealer ID'
            });
        }

        const dealership = await Dealerships.find({
            id: dealerId
        });

        res.status(200).json(dealership);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error fetching dealer by ID'
        });
    }
});

// Insert New Review
app.post('/insert_review', async (req, res) => {
    try {
        const data = req.body;

        console.log('Received review:', data);

        if (!data || !data.name || !data.review || !data.dealership) {
            return res.status(400).json({
                error: 'Missing required review details'
            });
        }

        const dealerId = parseInt(data.dealership, 10);

        if (Number.isNaN(dealerId)) {
            return res.status(400).json({
                error: 'Invalid dealership ID'
            });
        }

        // Generate a new review ID
        const latestReview = await Reviews.findOne().sort({ id: -1 });

        const newId = latestReview ? latestReview.id + 1 : 1;

        // Create new review
        const newReview = new Reviews({
            id: newId,
            name: data.name,
            dealership: dealerId,
            review: data.review,
            purchase: data.purchase,
            purchase_date: data.purchase_date,
            car_make: data.car_make,
            car_model: data.car_model,
            car_year: data.car_year
        });

        // Save review in MongoDB
        const savedReview = await newReview.save();

        console.log('Review saved successfully:', savedReview);

        return res.status(201).json({
            message: 'Review submitted successfully',
            review: savedReview
        });

    } catch (error) {
        console.error('Review submission error:', error);

        return res.status(500).json({
            error: 'Failed to submit review',
            details: error.message
        });
    }
});

// Connect to MongoDB and Start Server
async function startServer() {
    try {
        await mongoose.connect('mongodb://mongo_db:27017/', {
            dbName: 'dealershipsDB'
        });

        console.log('MongoDB connected successfully');

        await initializeDatabase();

        // IMPORTANT: Listen on 0.0.0.0 and port 3030
        app.listen(port, '0.0.0.0', () => {
            console.log(`Server running on port ${port}`);
            console.log(`http://0.0.0.0:${port}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Start Application
startServer();
