// Import the mongoose module to interact with the mongoDB database.
const mongoose = require("mongoose");

// Import and configu dotenv to load environment variables from a .env file into process.env
// making it easy to configure yor application's setting without hard-coding them into your source code.

require('dotenv').config();

//Connect to MongoDB database using the URI provided in the environment variables.
//The URI is expected to be defined in the .env file under the variable MONGO-URI.

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser:true,  //Use the new url Parer which is ,more secure and robust.
    useUnifiedTopology: true // Use the new Topology engine which helps in handling server discoverable and monitoring more effectively.
})
.then(() => console.log("MongoDB is connected.")) //Log a success message if the connection is successful.
.catch(err => console.error("MongoDB connection error.", err)); // Catch and log any errors that occur during connection.

//export the configured mongoose instance to be used in other parts of the application.
// This allows other files to require this configured instance and use it to define models, make queries, etc.
module.exports = mongoose;