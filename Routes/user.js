require('dotenv').config()

const express = require('express')
const Router = express()

const User = require('../models/User')

const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')



// ---------- Seller Signup ----------
Router.post('/signup', async(req,res) => {

    try
    {
        const {
            name,
            email,
            password,
            phone,
            shopName,
            shopDescription,
            shopCategory,
            address,
            city,
            state,
            pincode
        } = req.body


        const existingEmail = await User.findOne({email})

        if(existingEmail)
        {
            return res.status(400).json({
                error : "Email already exists"
            })
        }


        const existingPhone = await User.findOne({phone})

        if(existingPhone)
        {
            return res.status(400).json({
                error : "Phone number already exists"
            })
        }


        const hashPassword = await bcrypt.hash(password,10)


        const newUser = new User({

            name,
            email,
            password : hashPassword,
            phone,
            shopName,
            shopDescription,
            shopCategory,
            address,
            city,
            state,
            pincode

        })


        const savedUser = await newUser.save()


        res.status(200).json({
            message : "Signup Successful",
            user : {
                _id : savedUser._id,
                name : savedUser.name,
                email : savedUser.email,
                phone : savedUser.phone,
                shopName : savedUser.shopName,
                shopDescription : savedUser.shopDescription,
                shopCategory : savedUser.shopCategory,
                address : savedUser.address,
                city : savedUser.city,
                state : savedUser.state,
                pincode : savedUser.pincode,
                role : savedUser.role,
                profileImage : savedUser.profileImage,
                shopImage : savedUser.shopImage,
                products : savedUser.products,
                totalLikes : savedUser.totalLikes,
                totalDislikes : savedUser.totalDislikes,
                createdAt : savedUser.createdAt
            }
        })

    }
    catch(err)
    {
        console.log(err)

        res.status(500).json({
            error : err
        })
    }

})




// ---------- Seller Login ----------
Router.post('/login', async(req,res) => {

    try
    {
        const {email,password} = req.body

        const user = await User.findOne({email})

        if(!user)
        {
            return res.status(404).json({
                error : "User not found"
            })
        }


        const checkPassword = await bcrypt.compare(password,user.password)

        if(!checkPassword)
        {
            return res.status(400).json({
                error : "Invalid Password"
            })
        }


        const token = jwt.sign(
            {
                userId : user._id,
                role : user.role
            },
            process.env.SEC_KEY,
            {expiresIn : '7d'}
        )


        res.status(200).json({
            message : "Login Successful",

            token : token,

            user : {
                _id : user._id,
                name : user.name,
                email : user.email,
                phone : user.phone,
                shopName : user.shopName,
                shopDescription : user.shopDescription,
                shopCategory : user.shopCategory,
                address : user.address,
                city : user.city,
                state : user.state,
                pincode : user.pincode,
                role : user.role,
                profileImage : user.profileImage,
                shopImage : user.shopImage,
                products : user.products,
                totalLikes : user.totalLikes,
                totalDislikes : user.totalDislikes
            }
        })

    }
    catch(err)
    {
        console.log(err)

        res.status(500).json({
            error : err
        })
    }

})




// ---------- Seller Profile ----------
Router.get('/profile', async(req,res) => {

    try
    {
        const token = req.headers.authorization.split(" ")[1]

        const tokenData = jwt.verify(token,process.env.SEC_KEY)


        const user = await User.findById(tokenData.userId)
        //.populate('products')


        if(!user)
        {
            return res.status(404).json({
                error : "User not found"
            })
        }


        res.status(200).json({
            profile : {
                _id : user._id,
                name : user.name,
                email : user.email,
                phone : user.phone,
                shopName : user.shopName,
                shopDescription : user.shopDescription,
                shopCategory : user.shopCategory,
                address : user.address,
                city : user.city,
                state : user.state,
                pincode : user.pincode,
                role : user.role,
                profileImage : user.profileImage,
                shopImage : user.shopImage,
                products : user.products,
                totalLikes : user.totalLikes,
                totalDislikes : user.totalDislikes,
                createdAt : user.createdAt
            }
        })

    }
    catch(err)
    {
        console.log(err)

        res.status(500).json({
            error : err
        })
    }

})



module.exports = Router