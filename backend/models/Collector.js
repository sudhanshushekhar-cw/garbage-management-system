const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const collectorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
    trim: true,
  },
  passwordHash: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
  },
  assignedPincodes: {
    type: [String],
    required: [true, 'Please provide at least one assigned pincode'],
    validate: {
      validator: function (v) {
        return v && v.length > 0;
      },
      message: 'At least one pincode must be assigned',
    },
  },
  role: {
    type: String,
    default: 'collector',
    enum: ['collector'],
  },
}, {
  timestamps: true,
});

// Hash password before saving
collectorSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
  next();
});

// Compare password method
collectorSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.passwordHash);
};

module.exports = mongoose.model('Collector', collectorSchema);

