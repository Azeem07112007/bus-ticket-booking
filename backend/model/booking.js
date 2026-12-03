
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({

    bookingId: {
        type: String,
        required: true,
        unique: true
    },

    busId: {
        type: Number,
        required: true
    },

    busName: {
        type: String,
        required: true
    },

    from: {
        type: String,
        required: true
    },

    to: {
        type: String,
        required: true
    },

    travelDate: {
        type: String,
        required: true
    },

    selectedSeats: {
        type: [Number],
        required: true
    },

    totalAmount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        required: true
    },

    paymentStatus: {
        type: String,
        default: 'Pending'
    },

    bookingStatus: {
        type: String,
        default: 'Confirmed'
    },

    bookedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Booking', bookingSchema);
