const dotenv = require('dotenv');
dotenv.config()
const express = require('express');
const app = express();
const cors = require('cors');
const bcrypt = require('bcrypt');
const connectedToDB = require('./config/db');
const jwt = require('jsonwebtoken')
// const port = process.env.PORT || 3000;
//middleware
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());
app.use(async (req, res, next) => {
  try {
    await connectedToDB();
    next();
  } catch (error) {
    console.error('Database connection failed:', error);

    return res.status(503).json({
      success: false,
      message: 'Database connection unavailable'
    });
  }
});

// models
const userModel = require('./models/user');
// Routes
app.get('/',(req, res)=>{
  res.status(200).json({
    message: "hi user!"
  })
})
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
        success: false
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const createUser = await userModel.create({
      name,
      email,
      password: hash
    });

    const token = jwt.sign(
      { email },
      process.env.MONGO_JWT
    );

    res.status(201).json({
      data: createUser,
      success: true,
      token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
      success: false
    });
  }
});
app.get('/api/login', (req,res)=>{
})
app.post('/api/login', async(req,res)=>{
  const user =  await userModel.findOne({email: req.body.email});
  if(!user){
    return res.status(401).json({
      message: "user not found!"
    })
  }
  const isMatch = await bcrypt.compare(
    req.body.password,
    user.password
  )
  if(!isMatch){
    return res.status(401).json({
      message: "Invalid passoword",
    })
  }
  const token = jwt.sign({id: user._id}, process.env.MONGO_JWT);
  res.json({
    message: "Login successfully",
    token
  })
})
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })
// Remove app.listen() for this deployment approach

module.exports = app;