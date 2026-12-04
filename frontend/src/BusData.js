const BusData = [
    {
        id: 1,
        name: "KPN Travels",
        from: "Pollachi",
        to: "Coimbatore",
        time: "08:00 AM",
        price: 100,
        totalSeats: 40,
        bookedSeats: [2, 5, 8]
    },
    {
        id: 2,
        name: "City Express",
        from: "Pollachi",
        to: "Coimbatore",
        time: "06:00 PM",
        price: 130,
        totalSeats: 40,
        bookedSeats: [1, 4, 6]
    },
    {
        id: 3,
        name: "Royal Travels",
        from: "Coimbatore",
        to: "Pollachi",
        time: "09:00 AM",
        price: 100,
        totalSeats: 40,
        bookedSeats: [3, 7, 10]
    },
    {
        id: 4,
        name: "Star Travels",
        from: "Coimbatore",
        to: "Pollachi",
        time: "07:00 PM",
        price: 130,
        totalSeats: 40,
        bookedSeats: [2, 4, 9]
    },
    {
        id: 5,
        name: "Express Travels",
        from: "Pollachi",
        to: "Chennai",
        time: "08:00 AM",
        price: 900,
        totalSeats: 40,
        bookedSeats: [5, 6, 12]
    },
    {
        id: 6,
        name: "Green Line Travels",
        from: "Pollachi",
        to: "Chennai",
        time: "06:00 PM",
        price: 930,
        totalSeats: 40,
        bookedSeats: [1, 3, 7]
    },
    {
        id: 7,
        name: "Blue Bird Travels",
        from: "Chennai",
        to: "Pollachi",
        time: "09:00 AM",
        price: 900,
        totalSeats: 40,
        bookedSeats: [2, 5, 8]
    },
    {
        id: 8,
        name: "Red Line Travels",
        from: "Chennai",
        to: "Pollachi",
        time: "07:00 PM",
        price: 930,
        totalSeats: 40,
        bookedSeats: [1, 4, 6]
    },
    {
        id: 9,
        name: "KPN Travels",
        from: "Pollachi",
        to: "Madurai",
        time: "08:00 AM",
        price: 400,
        totalSeats: 40,
        bookedSeats: [3, 6, 9]
    },
    {
        id: 10,
        name: "City Express",
        from: "Pollachi",
        to: "Madurai",
        time: "06:00 PM",
        price: 430,
        totalSeats: 40,
        bookedSeats: [2, 7, 11]
    },
    {
        id: 11,
        name: "Royal Travels",
        from: "Madurai",
        to: "Pollachi",
        time: "09:00 AM",
        price: 400,
        totalSeats: 40,
        bookedSeats: [1, 5, 10]
    },
    {
        id: 12,
        name: "Star Travels",
        from: "Madurai",
        to: "Pollachi",
        time: "07:00 PM",
        price: 430,
        totalSeats: 40,
        bookedSeats: [4, 8, 12]
    },
    {
        id: 13,
        name: "Express Travels",
        from: "Pollachi",
        to: "Salem",
        time: "08:00 AM",
        price: 500,
        totalSeats: 40,
        bookedSeats: [2, 6, 10]
    },
    {
        id: 14,
        name: "Green Line Travels",
        from: "Pollachi",
        to: "Salem",
        time: "06:00 PM",
        price: 530,
        totalSeats: 40,
        bookedSeats: [3, 7, 11]
    },
    {
        id: 15,
        name: "Blue Bird Travels",
        from: "Salem",
        to: "Pollachi",
        time: "09:00 AM",
        price: 500,
        totalSeats: 40,
        bookedSeats: [1, 4, 9]
    },
    {
        id: 16,
        name: "Red Line Travels",
        from: "Salem",
        to: "Pollachi",
        time: "07:00 PM",
        price: 530,
        totalSeats: 40,
        bookedSeats: [5, 8, 12]
    },
    {
        id: 17,
        name: "KPN Travels",
        from: "Coimbatore",
        to: "Chennai",
        time: "08:00 AM",
        price: 800,
        totalSeats: 40,
        bookedSeats: [2, 4, 8]
    },
    {
        id: 18,
        name: "City Express",
        from: "Coimbatore",
        to: "Chennai",
        time: "06:00 PM",
        price: 830,
        totalSeats: 40,
        bookedSeats: [1, 6, 10]
    },
    {
        id: 19,
        name: "Royal Travels",
        from: "Chennai",
        to: "Coimbatore",
        time: "09:00 AM",
        price: 800,
        totalSeats: 40,
        bookedSeats: [3, 5, 9]
    },
    {
        id: 20,
        name: "Star Travels",
        from: "Chennai",
        to: "Coimbatore",
        time: "07:00 PM",
        price: 830,
        totalSeats: 40,
        bookedSeats: [2, 7, 11]
    },
    {
        id: 21,
        name: "Express Travels",
        from: "Coimbatore",
        to: "Madurai",
        time: "08:00 AM",
        price: 350,
        totalSeats: 40,
        bookedSeats: [1, 5, 8]
    },
    {
        id: 22,
        name: "Green Line Travels",
        from: "Coimbatore",
        to: "Madurai",
        time: "06:00 PM",
        price: 380,
        totalSeats: 40,
        bookedSeats: [4, 7, 12]
    },
    {
        id: 23,
        name: "Blue Bird Travels",
        from: "Madurai",
        to: "Coimbatore",
        time: "09:00 AM",
        price: 350,
        totalSeats: 40,
        bookedSeats: [2, 6, 9]
    },
    {
        id: 24,
        name: "Red Line Travels",
        from: "Madurai",
        to: "Coimbatore",
        time: "07:00 PM",
        price: 380,
        totalSeats: 40,
        bookedSeats: [3, 8, 11]
    },
    {
        id: 25,
        name: "KPN Travels",
        from: "Coimbatore",
        to: "Salem",
        time: "08:00 AM",
        price: 300,
        totalSeats: 40,
        bookedSeats: [2, 5, 10]
    },
    {
        id: 26,
        name: "City Express",
        from: "Coimbatore",
        to: "Salem",
        time: "06:00 PM",
        price: 330,
        totalSeats: 40,
        bookedSeats: [1, 4, 9]
    },
    {
        id: 27,
        name: "Royal Travels",
        from: "Salem",
        to: "Coimbatore",
        time: "09:00 AM",
        price: 300,
        totalSeats: 40,
        bookedSeats: [3, 6, 12]
    },
    {
        id: 28,
        name: "Star Travels",
        from: "Salem",
        to: "Coimbatore",
        time: "07:00 PM",
        price: 330,
        totalSeats: 40,
        bookedSeats: [2, 7, 10]
    },
    {
        id: 29,
        name: "Express Travels",
        from: "Chennai",
        to: "Madurai",
        time: "08:00 AM",
        price: 600,
        totalSeats: 40,
        bookedSeats: [1, 4, 8]
    },
    {
        id: 30,
        name: "Green Line Travels",
        from: "Chennai",
        to: "Madurai",
        time: "06:00 PM",
        price: 630,
        totalSeats: 40,
        bookedSeats: [3, 6, 11]
    },
    {
        id: 31,
        name: "Blue Bird Travels",
        from: "Madurai",
        to: "Chennai",
        time: "09:00 AM",
        price: 600,
        totalSeats: 40,
        bookedSeats: [2, 5, 9]
    },
    {
        id: 32,
        name: "Red Line Travels",
        from: "Madurai",
        to: "Chennai",
        time: "07:00 PM",
        price: 630,
        totalSeats: 40,
        bookedSeats: [4, 7, 12]
    },
    {
        id: 33,
        name: "KPN Travels",
        from: "Chennai",
        to: "Salem",
        time: "08:00 AM",
        price: 450,
        totalSeats: 40,
        bookedSeats: [1, 6, 10]
    },
    {
        id: 34,
        name: "City Express",
        from: "Chennai",
        to: "Salem",
        time: "06:00 PM",
        price: 480,
        totalSeats: 40,
        bookedSeats: [3, 5, 11]
    },
    {
        id: 35,
        name: "Royal Travels",
        from: "Salem",
        to: "Chennai",
        time: "09:00 AM",
        price: 450,
        totalSeats: 40,
        bookedSeats: [2, 4, 9]
    },
    {
        id: 36,
        name: "Star Travels",
        from: "Salem",
        to: "Chennai",
        time: "07:00 PM",
        price: 480,
        totalSeats: 40,
        bookedSeats: [5, 8, 12]
    },
    {
        id: 37,
        name: "Express Travels",
        from: "Madurai",
        to: "Salem",
        time: "08:00 AM",
        price: 350,
        totalSeats: 40,
        bookedSeats: [2, 6, 10]
    },
    {
        id: 38,
        name: "Green Line Travels",
        from: "Madurai",
        to: "Salem",
        time: "06:00 PM",
        price: 380,
        totalSeats: 40,
        bookedSeats: [1, 5, 9]
    },
    {
        id: 39,
        name: "Blue Bird Travels",
        from: "Salem",
        to: "Madurai",
        time: "09:00 AM",
        price: 350,
        totalSeats: 40,
        bookedSeats: [3, 7, 11]
    },
    {
        id: 40,
        name: "Red Line Travels",
        from: "Salem",
        to: "Madurai",
        time: "07:00 PM",
        price: 380,
        totalSeats: 40,
        bookedSeats: [2, 4, 8]
    }
];

export default BusData;
