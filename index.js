// const express = require("express"); // commonjs import, synchronous
import express from 'express'; // ES mosule import, asynchronous
import bodyParser from 'body-parser';
import productRouter from'./product_router.js';
import customerRouter from './customer_router.js';

const app = express();
//get client data in request.body
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));


app.use('/api/products',productRouter); // implementation
app.use('/api/v1/customers',customerRouter);

const PORT = 5000;

app.get('/',(req,res)=>{
    res.send('Hello World!');
});

app.get(
    '/api/data/:user', //path
    (req,res,next) => {
        console.log(req.params)
        const user = req.params.user;
        console.log(user)
        console.log(req.query)
        console.log(req.query.age)
        res.status(200).send(`Userasda: ${user}`)
    }
)

app.listen(PORT, () =>{
    console.log(`Server started at port ${PORT}`);
});

// module.exports = app; // commonjs module
export default app; // ES mosule export