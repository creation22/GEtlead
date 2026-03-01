import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
    placeId: { type: String, unique: true },
    name: String,
    address: String,
    phone: String,
    email: String,
    website: String,
    rating: Number,
    lat: Number,
    lng: Number,
    city: String,
    type: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model("Lead", LeadSchema);
