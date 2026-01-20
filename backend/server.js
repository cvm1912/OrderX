import express from 'express'
import connectDB from './config/db.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express()
const port = process.env.PORT || 5000;
connectDB();


app.get('/',(req,res)=>{
    res.send('API is running...')
})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`)
})