import express from 'express';
const customerRouter = express.Router();


customerRouter.get('/',(req,res) => {
    res.send("Customer Lsit");
})
// GET 
customerRouter.get('/users/all/get',(req,res) => {
    res.send("Customer Lsit");
})

// GET 
customerRouter.get('/users/one/:id',(req,res) => {
    const id = req.params.id;
    res.send(`Customer id: ${id}`);
})

// GET 
customerRouter.get('/client/one/:user/view',(req,res) => {

})

// POST
customerRouter.post('/users/new/add',(req,res) => {
    const customer = req.body;
    
    res.send(`Customer added`)
})

// POST 
customerRouter.post('/client/add/create',(req,res) => {
    const customer = req.body;
    console.log(customer);
    res.send(`Customer added`)
})

// PUT
customerRouter.put('/users/:uid/update',(req,res) => {
    const uid = req.params.id;
    const customer = req.body;
    console.log(`Patched ${uid}`);
    console.log(customer);
    res.send(`Patched`);
})

// PUT
customerRouter.put('/:iid/change/one',(req,res) => {
    const iid = req.params.id;
    const customer = req.body;
    console.log(`Patched ${iid}`);
    console.log(customer);
    res.send(`Patched`);
})

// DELETE
customerRouter.delete('/users/:uid/delete/one', (req,res) => {
    const uid = req.params.uid;
    console.log(`Deleted ${id}`);
    res.send(`Deleted ${id}`);
})

// DELETE
customerRouter.delete('/delete/one/:user_id', (req,res) => {
    const user_id = req.params.user_id;
    console.log(`Deleted ${user_id}`);
    res.send(`Deleted ${user_id}`);
})

export default customerRouter;