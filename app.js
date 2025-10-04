const express = require('express');
const session = require('express-session');
const User = require('./models/user');
const mongoose = require('./database');
const bcrypt = require('bcryptjs');
const app = express();
app.use(express.json());
app.use(express.static('public'));
// making it easy to configure your applications settong without hard coding them into your source code.
require('dotenv').config();
// Configure session middleware with session options. 
app.use(session({
    secret: process.env.SESSION_SECRET, // A secret used to sign the session ID cookie, to keep it secure and change i
    resave: true, // Forces the session to be saved back to the session store, even if it wasn't modified.
    saveUninitialized: false  // Forces a session that is "Uninitialized" to be saved to the store.
}));

//define a POST route for user registration.

app.post('/register', async(req, res) => {
    const { username, password } = req.body; // extract username and password from the request body.
    try{
        // Check if a user with the provided username already exists.
        const existingUser = await User.findOne({ username });
        if(existingUser)
        {
            // if a user exists, send a 409 Conflict HTTP status code and message.
            return res.status(409).send("Username Already Taken.");
        }
        //if no existing user, create a new user instance and save it to the database.
        const newUser = new User({ username, password });
        await newUser.save();

        // send a 201 Created HTTP status after successfull registration.
        res.status(201).send("User Registered Successfully.");
    }
    catch(error)
    {
        // Catch any other errors and send a 500 Internal server error status code.
        res.status(500).send(error.message);
    }
});

//Define a POST route for user login.
app.post('/login', async(req, res) => {
    try {
        const { username, password }= req.body; // extract username and password from the request body.
        const user = await User.findOne({ username });
        if(!user)
        {
            // if nouser found return 404 not founs=d status.
            return res.status(404).send('User Not Found.');
        }
         // use bcrypt to compare the submitted password with the stored hash password.
        const isMatch = await bcrypt.compare( password, user.password);
        if(!isMatch){
            // if password do not match, return 400 Bad request status.
            return res.status(400).send("Invalid Credentials.");
        }
        // If the credentials are correct, save the user info in the session.
        req.session.user = user;
        //send a succcess message.
        res.send("User logged in.");
    }
    catch(error) {
        // catch any errors and send a 500 Internal server erroe status code.
        res.status(500).send(error.message);
    }
});

//start a server on port 3000 and log a message to the console.
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});