// services/userService.js

const NotFoundError = require("@/utility/NotFoundError");
const User = require("@models/UserModel"); 

// Get all users
async function getAllUsersService() {
  try {
    const users = await User.find({});
    return users; // Return the fetched users
  } catch (error) {
    throw new Error("Failed to retrieve users."); // Re-throw a generic error
  }
}

// Get a user by ID
async function getUserByIdService(userId) {
  try {
    const user = await User.findById(userId); // Find user by ID
    if (!user) {
        const error = new Error("User not found.");
        error.statusCode = 404; // Add a status code to the error object
        throw error;
    }
    return user;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    throw new Error("Failed to retrieve user.");
  }
}

// Create a new user
async function createUserService(userData) {
  try {
    console.log(userData)
    const newUser = new User(userData); // Create a new user instance
    const savedUser = await newUser.save(); // Save the user to the database
    return savedUser;
  } catch (error) {
    console.error("Error creating user:", error);
    if(error.code==11000){
        throw new Error("Duplicates Entries not allowed.");
    }else{
        throw new Error("Failed to create user.");
    }
  }
}

// Update a user by ID
async function updateUserService(userData) {
  try {
    const body={
        name:userData?.name,
    }
    const updatedUser = await User.findByIdAndUpdate(userData?.id, body, {
      new: true, 
      runValidators:false
    });
    if (!updatedUser) {
      throw new NotFoundError("User not found for update.");
    }
    return updatedUser;
  } catch (error) {
    console.error("Error updating user:", error);
    if(error instanceof NotFoundError){
        throw error
    }else{
        throw new Error("Failed to update user.");
    }
  }
}

// Delete a user by ID
async function deleteUserService(userId) {
  try {
    const deletedUser = await User.findByIdAndDelete(userId); // Delete user by ID
    if (!deletedUser) {
        throw new NotFoundError(`User not found for deletion.`); 
    }
    return deletedUser;
  } catch (error) {

    console.error("Error deleting user:", error);
    if(error instanceof NotFoundError){
        throw error
    }else{
        throw new Error("Failed to delete user.");
    }
  }
}

module.exports = {
  getAllUsersService,
  getUserByIdService,
  createUserService,
  updateUserService,
  deleteUserService,
};
