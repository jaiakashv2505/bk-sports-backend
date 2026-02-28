const mongoose = require('mongoose');

const TournamentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sport: { type: String, required: true }, // Football, Badminton, etc.
    category: { type: String, required: true }, // U10, U14, etc.
    date: { type: Date, required: true },
    venue: { type: String, required: true },
    posterUrl: { type: String }, // Optional poster image
    availableSlots: { type: Number, default: 20 }, // Default slots
    whatsappMessage: { type: String }, // Optional, can be generated on client
    createdAt: { type: Date, default: Date.now }
});

const GallerySchema = new mongoose.Schema({
    imageUrl: { type: String, required: true },
    category: { type: String }, // Tournament name or Year
    title: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Will be hashed in real app, but user gave specific credentials request
    role: { type: String, default: 'admin' }
});

module.exports = {
    Tournament: mongoose.model('Tournament', TournamentSchema),
    Gallery: mongoose.model('Gallery', GallerySchema),
    User: mongoose.model('User', UserSchema)
};
