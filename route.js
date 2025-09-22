let express = require("express")
const router = express.Router()
let userController = require("./controllers/userController.js")
router.get('/',userController.home)
router.post("/register",userController.register)
router.post("/login",userController.login)
module.exports = router