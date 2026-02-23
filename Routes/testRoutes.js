const express = require("express")
const bulkuController=require("../Controlls/testControlls")

const bulkRouter =express.Router()


bulkRouter.post('/bulk-create',bulkuController.addUser)
bulkRouter.put('/bulk-update/:id' ,bulkuController.updateFrom)

module.exports= bulkRouter