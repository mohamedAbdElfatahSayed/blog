require('dotenv').config()
const cors=require('cors')
const express=require('express')
const connectToDB=require("./config/connectToDB")
const helmet=require('helmet')
const hpp=require('hpp')
const xss = require("xss");
const rateLimit=require('express-rate-limit')
const sanitizeMiddleware =require('./middlewares/sanitize')
const { errorHandler, notFound } = require('./middlewares/error')
//connect database
connectToDB()

//inti App
const app=express()
//middlewars
app.use(express.json())
//security by helmet
// app.use(helmet())
// app.use(hpp())
//xss
app.use((req, res, next) => {
  if (req.body) {
    for (let key in req.body) {
      if (typeof req.body[key] === "string") {
        req.body[key] = xss(req.body[key]);
      }
    }
  }
  next();
});
//xss anther
// app.use(sanitizeMiddleware)
//rate limit
app.use(rateLimit({
    windowMs:10 * 60 * 1000,
    max:200
}))
//cors
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,   // مهم جدًا
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
}))




app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000")
  res.header("Access-Control-Allow-Credentials", "true")
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization")
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS")
  
  // التعامل مع preflight
  if (req.method === "OPTIONS") return res.sendStatus(200)
  
  next()
})
//routes
app.use('/api/auth',require('./routes/authRoute'))
app.use('/api/users',require('./routes/usersRoute'))
app.use('/api/posts',require('./routes/postRoute'))
app.use('/api/comments',require('./routes/commentsRoute'))
app.use('/api/categories',require('./routes/categoryRoute'))
app.use('/api/password',require('./routes/passwordRoute'))
app.use(notFound)
app.use(errorHandler)


const PORT=process.env.PORT|| 8000
app.listen(PORT,()=>console.log(`sever is runing on ${process.env.PORT} in mode ${process.env.NODE_ENV}`))