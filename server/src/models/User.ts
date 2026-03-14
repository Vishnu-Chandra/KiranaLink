import mongoose from 'mongoose';

const pointSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['Point'],
        required: true
    },
    coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
        validate: {
            validator: (coords: number[]) => Array.isArray(coords) && coords.length === 2,
            message: 'Location coordinates must be [longitude, latitude]'
        }
    }
}, { _id: false });

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    username: { type: String, unique: true, sparse: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Hashed
    phoneNumber: { type: String },
    googleId: { type: String, unique: true, sparse: true },
    shopName: { type: String },
    avatar: { type: String },
    location: { type: pointSchema, default: undefined },
    address: { type: String } // Optional: store formatted address
}, { timestamps: true });

// Add geospatial index for efficient location queries
userSchema.index({ location: '2dsphere' });

export const User = mongoose.model('User', userSchema);
