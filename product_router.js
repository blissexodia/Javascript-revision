import express from 'express';
const productRouter = express.Router();
// GET
productRouter.get('/',(req,res) => {
    res.send('Product List');
})
// Get One
productRouter.get('/:id',(req,res)=>{
    const id = req.params.id;
    res.send(`Get One: ${id}`);
})
// POST - create
productRouter.post('/',(req,res)=> {
    const product = req.body;
    console.log(product);
    console.log(req.body.name)
    res.status(201).send(`Created`);
})
// PUT - update(full update)
productRouter.put('/:id',(req,res)=>{
    const id = req.params.id;
    const product = req.body;
    console.log(`Update ${id}`,product);
    res.send(`Updated ${id}`);
})
// PATCH - update (partial update)
productRouter.patch('/:id/edit',(req,res) => {
    const id = req.params.id;
    const product = req.body;
    console.log(`Partial Update ${id}`, product);
    req.send(`Patched ${id}`);
})
// DELETE
productRouter.delete('/:id',(req,res) => {
    const id = req.params.id;
    console.log(`Deleted ${id}`);
    res.send(`Deleted ${id}`);
})
export default productRouter;