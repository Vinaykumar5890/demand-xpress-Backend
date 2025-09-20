//IMPORTS
const express = require("express")
const cors  = require("cors")
const mongoose = require("mongoose")
const auth  = require("./middlewares/auth")
const authRoutes  = require("./routes/auth")
const contactRoutes  = require("./routes/contact")

//APP CONFIG
const app = express()
app.use(express.json())
app.use(cors({"origin":"*"}))
require("dotenv").config()


//ROUTES 
app.use("/api/auth",authRoutes)
app.use("/api/contact",auth,contactRoutes)



const PORT  = process.env.PORT ||3000
const MONGO_URL = process.env.MONGO_URL

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));


//App Listen
app.listen(PORT ,()=>{
    console.log(`server is running at port http://localhost:${PORT}`)
})