const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

    name : {
        type : String,
        required : true
    },

    email : {
        type : String,
        required : true,
        unique : true
    },

    password : {
        type : String,
        required : true
    },

    phone : {
        type : String,
        required : true,
        unique : true
    },

    shopName : {
        type : String,
        required : true
    },

    shopDescription : {
        type : String
    },

    shopCategory : {
        type : String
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

    profileImage : {
        type : String
    },

    shopImage : {
        type : String
    },

    role : {
        type : String,
        enum : ['seller','admin'],
        default : 'seller'
    },

    products : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Product'
        }
    ],

    totalLikes : {
        type : Number,
        default : 0
    },

    totalDislikes : {
        type : Number,
        default : 0
    }

},
{
    timestamps : true
})

module.exports = mongoose.model('User',userSchema)