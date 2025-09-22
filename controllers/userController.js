let User = require("../models/User")
const validator = require("validator")
exports.home = function(req,res){
    res.render("home-guest")
}
exports.login = function(req,res){
    let user = new User(req.body)
    user.login().then(function(result){
        res.send(result)
    }).catch(function(error){
        res.send(error)
    })
}
exports.register = function(req,res){
    let user = new User(req.body)
    console.log(user.register())
    if(user.errors){
        res.send(user.errors)
        return
    }
}
