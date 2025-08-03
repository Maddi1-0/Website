// Import required modules
const mongoose = require('mongoose');

// Define user schema
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: { type: String,  },
  forename: { type: String,  },
  surname: { type: String,  },
  address: { type: String,  },
  category: { type: String, enum: ['support', 'observer'],  },
  status: { type: String, enum: ['active', 'inactive', 'suspended'],  }
});

// Create User model from schema
const User = mongoose.model('User', userSchema);

// Export User model
module.exports = User;
