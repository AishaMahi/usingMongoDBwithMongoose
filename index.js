const express = require ('express');
const connectDB = require('./db')
const app = express();
const users = require("./routes/app")
const port = 3000;

//express middleware
app.use(express.json());

//connection to db
connectDB();

app.use('/user', users);

app.get('/', (req, res) =>{
    console.log("Inside home");
    res.send("Im a route handler");
})

app.listen(port, () =>{
    console.log("Im listening");
})