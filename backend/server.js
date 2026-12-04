const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bcrypt = require("bcryptjs");

require('dotenv').config()

const Busbook = require('./model/createbus')
const Booking = require('./model/booking')
const SeatReservation = require('./model/seatreservation');
const User = require("./model/user");

const app = express()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected Successfully..."))
.catch((err) => console.log("DB Connection Error:", err))

app.get("/", (req, res) => {
    res.send("Welcome To Bus Booking System")
})


const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

app.get("/getbus", async (req, res) =>
{
    try
    {
        const { from, to } = req.query
        const query = {}

        if (from)
        {
            query.from = { $regex: new RegExp(`^${escapeRegex(from.trim())}$`, "i") }
        }
        if (to)
        {
            query.to = { $regex: new RegExp(`^${escapeRegex(to.trim())}$`, "i") }
        }

        const busbook = await Busbook.find(query)

        res.json(busbook)

    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
})


app.get("/getbus/:id", async (req,res) =>
{
    try
    {
        const busbook = await Busbook.findById(req.params.id)
        if(!busbook)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        await res.json(busbook)
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Bus Booking ID"})
    }
})

app.post("/newbusbook",async(req,res) =>
{
    try
    {
        if (Array.isArray(req.body))
        {
            const busesToInsert = req.body.map((bus, index) => ({
                id: bus.id ?? Date.now() + index,
                name: bus.name,
                from: bus.from,
                to: bus.to,
                time: bus.time,
                price: bus.price,
                totalSeats: bus.totalSeats,
                bookedSeats: bus.bookedSeats || []
            }))

            const savedBuses = await Busbook.insertMany(busesToInsert)

            return res.status(201).json(
            {
                message: "Data Insertion Success",
                busbooks: savedBuses
            })
        }

        const newBusbook = new Busbook(
        {
            id: req.body.id ?? Date.now(),
            name: req.body.name,
            from: req.body.from,
            to: req.body.to,
            time: req.body.time,
            price: req.body.price,
            totalSeats: req.body.totalSeats,
            bookedSeats: req.body.bookedSeats || []
        })

        const savedBusbook = await newBusbook.save()

        res.status(201).json(
        {
            message: "Data Insertion Success",
            busbook: savedBusbook
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }
})


app.put("/updbusbook/:id", async (req, res) =>
{
    try
    {
        const updatedBusbook = await Busbook.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                from: req.body.from,
                to: req.body.to,
                time: req.body.time,
                price: req.body.price,
                totalSeats: req.body.totalSeats,
                bookedSeats: req.body.bookedSeats
            }, 
            {
                new: true,
                runValidators: true
            }
        )
        if(!updatedBusbook)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }
        res.json(
        {
            message: "Record Updated Successfully",
            Busbook: updatedBusbook 
        })
    }
    catch(err)
    {
        res.status(400).json({message: err.message})
    }

})




app.delete("/delbusbook/:id", async (req, res) =>
{
    try
    {
        const deletedBusbook = await Busbook.findByIdAndDelete(
            req.params.id
        )

        if(!deletedBusbook)
        {
            return res.status(404).json(
                {message: "Data Not Found"}
            )
        }

        res.json(
        {
            message: "Deletion Successful",
            Busbook: deletedBusbook
        })
    }
    catch(err)
    {
        res.status(400).json({message: "Invalid Bus Booking ID"})
    }
})


app.post('/bookings', async (req, res) => {
    let bookingId;

    try {
        const { bus, travelDate, selectedSeats, paymentMethod } = req.body;

        if (!bus || !selectedSeats?.length || !travelDate || !paymentMethod) {
            return res.status(400).json({
                message: 'Missing booking details'
            });
        }

        const seats = selectedSeats.map(Number);

        if (
            new Set(seats).size !== seats.length ||
            seats.some(s => !Number.isInteger(s) || s < 1 || s > Number(bus.totalSeats))
        ) {
            return res.status(400).json({
                message: 'Invalid seat selection'
            });
        }

        if (!['UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Cash'].includes(paymentMethod)) {
            return res.status(400).json({
                message: 'Invalid payment method'
            });
        }

        bookingId = 'BUS' + Date.now();

        await SeatReservation.insertMany(
            seats.map(seat => ({
                busId: bus.id,
                travelDate,
                seatNumber: seat,
                bookingId
            }))
        );

        const newBooking = new Booking({
            bookingId,
            busId: bus.id,
            busName: bus.name,
            from: bus.from,
            to: bus.to,
            travelDate,
            selectedSeats: seats,
            totalAmount: Number(bus.price) * seats.length,
            paymentMethod,
            paymentStatus: 'Pending',
            bookingStatus: 'Pending'
        });

        const savedBooking = await newBooking.save();

        res.status(201).json({
            message: 'Booking stored successfully',
            booking: savedBooking
        });

    } catch (err) {

        if (bookingId) {
            await SeatReservation.deleteMany({ bookingId });
        }

        if (err.code === 11000) {
            return res.status(409).json({
                message: 'One or more seats have already been booked'
            });
        }

        res.status(500).json({
            message: err.message
        });
    }
});

app.get('/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.json(bookings);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.get('/reserved-seats', async (req, res) => {
    try {
        const { busId, travelDate } = req.query;

        if (busId && travelDate) {
            const reservations = await SeatReservation.find({
                busId: Number(busId),
                travelDate
            });

            return res.json({
                bookedSeats: reservations.map(r => r.seatNumber)
            });
        }

        if (!busId && !travelDate) {
            const reservations = await SeatReservation.find();
            const reservedSeatsByBus = {};

            reservations.forEach((r) => {
                if (!reservedSeatsByBus[r.busId]) {
                    reservedSeatsByBus[r.busId] = [];
                }
                reservedSeatsByBus[r.busId].push(r.seatNumber);
            });

            return res.json({ reservedSeatsByBus });
        }

        return res.status(400).json({
            message: 'busId and travelDate are required'
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email Already Registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Bus User Registered Successfully"
        });

    }
    catch (err) {
        console.log(err);

        res.status(500).json({
            message: "Registration Failed"
        });
    }
});

app.post("/login", async (req, res) =>
{
    try
    {
        const {email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch)
        {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }
        res.json({
            message: "Login Successful",
            name: user.name
        });
    }
    catch (err)
    {
        res.status(500).json({
            message: "Login Failed"
        });
    }
});



app.listen(process.env.PORT || 3500, () =>
{
    console.log("Server is Running On PORT 3500")
})