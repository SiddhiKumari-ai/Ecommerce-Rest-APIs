const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({

    sellerId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },

    productName : {
        type : String,
        required : true
    },

    title : {
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

    category : {
        type : String,
        required : true
    },

    price : {
        type : Number
    },

  imageUrl: {
    type: String
  },

  imageId: {
    type: String
  },

    address : {
        type : String,
        required : true
    },

    city : {
        type : String
    },

    state : {
        type : String
    },

    pincode : {
        type : String,
        required : true
    },

    keywords : [
        {
            type : String
        }
    ],

    likes : {
        type : Number,
        default : 0
    },

    likedBy : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User'
        }
    ],

    dislikes : {
        type : Number,
        default : 0
    },

    dislikedBy : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User'
        }
    ],

    commentsCount : {
        type : Number,
        default : 0
    }

},
{
    timestamps : true
})

module.exports = mongoose.model('Product',productSchema)