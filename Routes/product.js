require('dotenv').config()

const express = require('express')
const Router = express()

const jwt = require('jsonwebtoken')

const Product = require('../models/Product')
const User = require('../models/User')
const cloudinary = require('cloudinary').v2


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SEC
})



// ---------- Add Product ----------
Router.post('/add-product', async (req, res) => {

    try {
        const token = req.headers.authorization.split(" ")[1]

        const tokenData = jwt.verify(token, process.env.SEC_KEY)


        const seller = await User.findById(tokenData.userId)

        if (!seller) {
            return res.status(404).json({
                error: "Seller not found"
            })
        }

        console.log(req.files.productImage)
        const uploadedImage = await cloudinary.uploader.upload(req.files.productImage.tempFilePath, {
            resource_type: "image",
            folder: "productImage"
        })



        const newProduct = new Product({

            sellerId: tokenData.userId,
            productName: req.body.productName,
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            imagelUrl: uploadedImage.secure_url,
            imagelId: uploadedImage.public_id,
            address: req.body.address,
            city: req.body.city,
            state: req.body.state,
            pincode: req.body.pincode,
            keywords: req.body.keywords
        })


        const savedProduct = await newProduct.save()


        seller.products.push(savedProduct._id)

        await seller.save()


        res.status(200).json({
            message: "Product Added Successfully",
            product: savedProduct
        })

    }
    catch (err) {
        console.log(err)

        res.status(500).json({
            error: err
        })
    }

})




// ---------- Get All Products ----------
Router.get('/all-products', async (req, res) => {

    try {
        const products = await Product.find()
            .populate('sellerId', 'name shopName phone email address city state pincode')


        res.status(200).json({
            totalProducts: products.length,
            allProducts: products
        })

    }
    catch (err) {
        console.log(err)

        res.status(500).json({
            error: err
        })
    }

})




// ---------- Product Details ----------
Router.get('/product-details/:productId', async (req, res) => {

    try {
        const product = await Product.findById(req.params.productId)
            .populate('sellerId', 'name shopName phone email address city state pincode')


        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            })
        }


        res.status(200).json({
            productDetails: product
        })

    }
    catch (err) {
        console.log(err)

        res.status(500).json({
            error: err
        })
    }

})




// ---------- Update Product ----------
Router.put('/update-product/:productId', async (req, res) => {

    try {
        const token = req.headers.authorization.split(" ")[1]

        const tokenData = jwt.verify(token, process.env.SEC_KEY)


        const product = await Product.findById(req.params.productId)

        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            })
        }


        if (tokenData.userId != product.sellerId) {
            return res.status(401).json({
                error: "You can't update this product"
            })
        }


        const updatedProduct = await Product.findByIdAndUpdate(

            req.params.productId,

            {

                productName: req.body.productName,
                title: req.body.title,
                description: req.body.description,
                category: req.body.category,
                price: req.body.price,
                productImages: req.body.productImages,
                address: req.body.address,
                city: req.body.city,
                state: req.body.state,
                pincode: req.body.pincode,
                keywords: req.body.keywords

            },

            { new: true }

        )


        res.status(200).json({
            message: "Product Updated Successfully",
            updatedProduct: updatedProduct
        })

    }
    catch (err) {
        console.log(err)

        res.status(500).json({
            error: err
        })
    }

})




// ---------- Delete Product ----------
Router.delete('/delete-product/:productId', async (req, res) => {

    try {
        const token = req.headers.authorization.split(" ")[1]

        const tokenData = jwt.verify(token, process.env.SEC_KEY)


        const product = await Product.findById(req.params.productId)

        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            })
        }


        if (tokenData.userId != product.sellerId) {
            return res.status(401).json({
                error: "You can't delete this product"
            })
        }


        // Cloudinary image deletion will happen here
        if (product.imageId) {
            await cloudinary.uploader.destroy(product.imageId)
        }


        await Product.findByIdAndDelete(req.params.productId)


        res.status(200).json({
            message: "Product Deleted Successfully"
        })

    }
    catch (err) {
        console.log(err)

        res.status(500).json({
            error: err
        })
    }

})


module.exports = Router