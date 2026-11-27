const dotenv = require('dotenv');
dotenv.config()
const express = require('express');
const app = express();
const cors = require('cors');
const bcrypt = require('bcrypt');
const connectedToDB = require('./config/db');
const jwt = require('jsonwebtoken')
connectedToDB()
const port = process.env.PORT || 3000;

//middleware
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());


// models
const userModel = require('./models/user');

// Routes
app.get('/',(req, res)=>{
  res.status(200).json({
    message: "hi user!"
  })
})
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(201).json({
      message: "name, email, password required....",
      success: false
    })
  }
  bcrypt.genSalt(10, function (err, salt) {
    bcrypt.hash(password, salt, function (err, hash) {
      const createUser = userModel.create({
        name,
        email,
        password: hash
      })
      const token = jwt.sign({ email }, process.env.MONGO_JWT);
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
      })
      res.status(201).json({
        data: createUser,
        success: true,
        token
      })
    });
  });
})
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
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})