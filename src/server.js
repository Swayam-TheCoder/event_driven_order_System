import express from 'express'
import dotenv from 'dotenv'
import kafka, { producer } from './config/kafka.js'
import orderRoutes from './routes/order.routes.js'

dotenv.config()

const app = express()

app.use(express.json())

app.use("/api/orders", orderRoutes);

const PORT = 5000 || process.env.PORT;

app.get("/", (req, res) => {
  res.json({
    message: "Order Management System is running",
    kafka: "Connected"
  })
})


const startServer = async() => {
  try{
    await producer.connect()

    console.log("Kafka Producer connected Successfully")

    app.listen(PORT, () => {
      console.log(`Server is running on the PORT ${PORT}`)
    })
  } 
  catch(err){
    console.log("server failed")
    process.exit(1)
  }
}

startServer()