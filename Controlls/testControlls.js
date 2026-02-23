const bulkusers = require("../Module/testmodule")

const addUser = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            walletBalance,
            isBlocked,
            kycStatus,
            deviceInfo_ipAddress,
            eviceInfo_deviceType,
            deviceInfo_os
        } = req.body


        const newUser = new bulkusers({
            fullName,
            email,
            phone,
            walletBalance,
            isBlocked,
            kycStatus,
            deviceInfo_ipAddress,
            eviceInfo_deviceType,
            deviceInfo_os

        })

        const data = await newUser.save()

        res.status(200).json({
            massage:"user Added Suceessfully",data
        })
    }catch(err){
        console.log(err);

        res.status(500).json({
            massage:"user not add Suceessfully",err
        })
        
    }
}

const updateFrom =async(req,res) => {
    try{
        const userUpdate= req.body
        const userData = await bulkusers.findByIdAndUpdate(req.params.id, userUpdate,{new:true})
         res.status(200).json({   massage:"user updateed Suceessfully",userData})

    }catch(err){
        console.log(err);

        res.status(500).json({
            massage:"user not  updated Suceessfully",err
        })
        
    }
}


module.exports={addUser,updateFrom}