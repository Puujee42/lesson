let validator = require("validator")
const userCollection = require("../db").collection("users")
let bcrypt = require("bcrypt")
let User = function(data){
    this.data = data
    this.username = "saraa"
    this.errors = []
}
User.prototype.login =  async function(){
    return new Promise(async (resolve,reject)=>{
        let loginuser = await userCollection.findOne({
            username:this.data.username
        })
        if(loginuser && loginuser.password === this.data.password){
            resolve("nice")
        }else{
            resolve("fail")
        }
    })
}
// User.prototype.login =  async function(){
//    let loginuser = await userCollection.findOne({
//         username: this.data.username
//     })
//     if(loginuser && loginuser.password === this.data.password){
//         callback("login good")
//     }else{
//         console.log("NO")
//     }
// }
User.prototype.validate = function(){
    console.log(this.data)
    if(!this.data.username) this.errors.push("ner bic")
    if(!this.data.email) this.errors.push("email bic")
    if(!this.data.password) this.errors.push("pass bic")
    if(this.data.username && !validator.isAlphanumeric(this.data.username)){
        this.errors.push("ner zovhog useg too")
    }
    if(this.data.gmail && !validator.isEmail(this.data.email)){
        this.errors.push("gmail zas")
    }
    if(this.data.password.length <= 5){
        this
    }
}
User.prototype.register = function(req,res){
    console.log("registering")
    this.validate()
    if(!this.errors.length){
       let salt = bcrypt.genSaltSync()
       this.data.password = bcrypt.hashSync(this.data.password,salt)
       userCollection.insertOne(this.data)
    }
}
module.exports = User
