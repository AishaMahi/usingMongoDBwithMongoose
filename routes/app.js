const express = require('express');
const Router = express.Router();
const app = express();
const port = 3000;

const User = require('../model/userModel')

//view/read route

Router.get('/users', async(req, res) =>{
    try{
        const user = await User.find();
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
})

//create 
Router.post('/users', async(req, res) =>{
    try{
        const{name, age, weight} = req.body;
        const newUser = new User({name, age, weight});
        await newUser.save();
        res.status(200).json({
            success: true,
            user: newUser,
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
})

//update
Router.put('/users/:id', async(req, res) =>{
    const {id} = req.params;
    const {name, age, weight} = req.body;
    try{
        const updatedUser = await User.findByIdAndUpdate(id, {name, age, weight});
        if(!updatedUser){
            res.json({
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,  
            user: updatedUser
        }) 
    } catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
})

//delete
Router.delete('/users/:id', async(req, res) =>{
    const{id} = req.params;
    // const {name, age, weight} = req.body;

    try{
        const deletedUser = await User.findByIdAndDelete(id);
        if(!deletedUser){
            res.json({
                message: "user not found",
            })
        }
        res.status(200).json({
            deleted :true,
            message : `Deleted the user ${deletedUser.name}`
        })
    } catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
})
module.exports = Router;