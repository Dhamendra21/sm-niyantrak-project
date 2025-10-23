const userModel =  require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const registerUser =  async (req,res)=>{
    const {fullName : name, email, password } = req.body
    const isUser = await userModel.findOne({email})

    if(isUser){
        return res.status(400).json({message : "user already exists"})
    }

    const hashedPassword  = await bcrypt.hash(password, 10 )

    const user = await userModel.create({
        fullname:name,
        email:email,
        password: hashedPassword
    })

    const token = jwt.sign({userId : user._id}, process.env.JWT_SECRET)
    res.cookie("token",token)
    res.status(201).json({ message : "user registered successfully "} )
}

const loginUser =  async (req,res)=>{
    const {email,password} = req.body
    const user =  await userModel.findOne({email})
   
   
    if(!user){
        return res(400).json({message: " invalid password"})
    }

    const isValidPassword  = bcrypt.compare(password, user.password)
    
    if(!isValidPassword){
        return res(400).json({message : 'Invalid Password'})
    }

    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)
    res.cookie("token",token)
    res.status(200).json({
        message: "user logged in"
    })
    
}

module.exports = {
    registerUser,
    loginUser
}