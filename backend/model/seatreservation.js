
const mongoose = require('mongoose');

const seatReservationSchema = new mongoose.Schema({

    busId: {
        type: Number,
        required: true
    },

    travelDate: {
        type: String,
        required: true
    },

    seatNumber: {
        type: Number,
        required: true
    },

    bookingId: {
        type: String,
        required: true
    }

});

seatReservationSchema.index(
    { busId: 1, travelDate: 1, seatNumber: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    'SeatReservation',
    seatReservationSchema
);
