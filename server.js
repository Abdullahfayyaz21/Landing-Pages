const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const path = require("path")

const app = express()
const PORT = 3000

/* ---------------- MIDDLEWARE ---------------- */

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

/* ---------------- SERVE STATIC WEBSITE ---------------- */

app.use(express.static(path.join(__dirname)))

/* ---------------- TEMP DATA STORAGE ---------------- */

let reservations = []
let contacts = []
let reviews = []

/* ---------------- ROUTES ---------------- */

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"))
})

/* -------- RESERVATION API -------- */

app.post("/api/reservation", (req, res) => {

    const { name, email, phone, date, time, guests } = req.body

    if (!name || !date || !time) {
        return res.status(400).json({
            message: "Missing required fields"
        })
    }

    const reservation = {
        id: Date.now(),
        name,
        email,
        phone,
        date,
        time,
        guests
    }

    reservations.push(reservation)

    console.log("New reservation:", reservation)

    res.json({
        success: true,
        message: "Reservation received",
        reservation
    })
})

/* -------- CONTACT FORM -------- */

app.post("/api/contact", (req, res) => {

    const { name, email, message } = req.body

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "All fields required"
        })
    }

    const contact = {
        id: Date.now(),
        name,
        email,
        message
    }

    contacts.push(contact)

    console.log("New message:", contact)

    res.json({
        success: true,
        message: "Message received"
    })
})

/* -------- REVIEW API -------- */

app.post("/api/review", (req, res) => {

    const { name, rating, review } = req.body

    const newReview = {
        id: Date.now(),
        name,
        rating,
        review
    }

    reviews.push(newReview)

    console.log("New review:", newReview)

    res.json({
        success: true,
        message: "Review submitted"
    })
})

/* -------- GET DATA (ADMIN / DEBUG) -------- */

app.get("/api/reservations", (req, res) => {
    res.json(reservations)
})

app.get("/api/contacts", (req, res) => {
    res.json(contacts)
})

app.get("/api/reviews", (req, res) => {
    res.json(reviews)
})

/* ---------------- START SERVER ---------------- */

app.listen(PORT, () => {
    console.log(`🚀 Bistro server running at:`)
    console.log(`http://localhost:${PORT}`)
})