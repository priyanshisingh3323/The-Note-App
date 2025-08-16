// Import the Mongoose library
// const mongoose = require("mongoose");
import mongoose from "mongoose";

// Define the user schema using the Mongoose Schema constructor
const userSchema = new mongoose.Schema(
	{
		// Define the name field with type String, required, and trimmed
		name: {
			type: String,
			required: true,
			trim: true,
		},
		
		// Define the email field with type String, required, and trimmed
		email: {
			type: String,
			required: true,
			trim: true,
            
		},

		// Define the password field with type String and required
		password: {
			type: String,
			required: true,
		}
    }
);
const User = mongoose.model('User', userSchema);
export default User