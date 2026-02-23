const express = require("express")
const mongoose = require("mongoose")

const testRouter = require('./Routes/testRoutes')
const cors = require("cors")



const PORT=5000
const app = express()
app.use(cors())
app.use(express.json())

// app.use(testRouter)

mongoose.connect("mongodb://localhost:27017/test")
.then(()=>console.log("DB connected "))
.catch(()=>console.log('DB Connected error'));



app.use(testRouter)


app.listen(PORT,()=>{
    console.log(`server on port ${PORT}`);
    
})

