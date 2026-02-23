const mongoose = require("mongoose")

const BulkuserSchema = new mongoose.Schema({

    // Core Identity Fields
    fullName: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    phone: {
        type: String,
        require: true
    },

    // Financial Fields 

    walletBalance: {
        type: Number,
        require: true,
        default: 0
    },

    // Account Status Fields
    isBlocked: {
        type: Boolean,
        require: true,
        default: false
    },
    kycStatus: {
        type: Boolean,
        require: false,
    },

    // Device & Tracking Information

    deviceInfo_ipAddress: {
        type: String,
        require: true
    },
    eviceInfo_deviceType: {
        type: String,
        require: true
    },
    deviceInfo_os: {
        type: String,
        require: true
    },


})

const BulkuserModule = mongoose.model('bulkusers' , BulkuserSchema)


module.exports=BulkuserModule