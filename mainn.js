import express from "express";


const app=express();
app.use(express.json());

app.get('/', (req,res)=>{
    res.json({
        statusCode:200,
        message:"success"
    })
})
app.post('/', (req,res)=>{
    res.json({
        statusCode:201,
        message:"success",
        data:req.body
    })
})

app.put('/:id', (req,res)=>{
    const id = req.params.id;
    const data=req.body;
    res.json({
        statusCode:200,
        message:"success",
        id,
        data
    })
})
app.delete('/:id', (req,res)=>{
    const id = req.params.id;
    res.json({
        statusCode:200,
        message:"success",
        id,
        data:{}
    })
})

const PORT=3000
app.listen(PORT,()=>{console.log("server on port",PORT)})