import express from "express";
import { read, write } from "./file.controller.js";

const app = express();
app.use(express.json())

app.post('/', async (req, res) => {
    try {
        const currentData = await read();
        const newUser = { id: !currentData?.length ? 1 : currentData.at(-1).id + 1, ...req.body };
        currentData.push(newUser);
        const result = await write(currentData);
        if (result !== true) {
            return res.status(500).json({
                statusCode: 500,
                message: result
            })
        }
        return res.status(201).json({
            statusCode: 201,
            message: "Success",
            data: newUser
        })
    } catch (error) {
        return res.status(500).json({
            statusCode: 500,
            message: error.message || 'Internal server error'
        })
    }
})
app.get('/', async (req, res) => {
    try {
        const currentData = await read();
        return res.status(200).json({
            statusCode: 200,
            message: "Success",
            data: currentData
        })
    } catch (error) {
        return res.status(500).json({
            statusCode: 500,
            message: error.message || 'Internal server error'
        })
    }
})
app.get('/:id', async (req, res) => {
    try {
        const currentData = await read();
        const id = +req.params.id;
        const index = currentData.findIndex(e => e.id === id);
        if (index === -1) {
            return res.status(404).json({
                statusCode: 404,
                message: "Data not fount"
            })
        }
        return res.status(200).json({
            statusCode: 200,
            message: "Success",
            data: currentData[index]
        })
    } catch (error) {
        return res.status(500).json({
            statusCode: 500,
            message: error.message || 'Internal server error'
        })
    }
})
app.put('/:id', async (req, res) => {
    try {
        const currentData = await read();
        const id = +req.params.id;
        const index = currentData.findIndex(e => e.id === id);
        if (index === -1) {
            return res.status(404).json({
                statusCode: 404,
                message: "Data not fount"
            })
        }
        const newUser=req.body;
        currentData[index]={...currentData?.[index],...newUser};
        await write(currentData);
        return res.status(200).json({
            statusCode: 200,
            message: "Success",
            data: currentData[index]
        })
    } catch (error) {
        return res.status(500).json({
            statusCode: 500,
            message: error.message || 'Internal server error'
        })
    }
})
app.delete('/:id', async (req, res) => {
    try {
        const currentData = await read();
        const id = +req.params.id;
        const index = currentData.findIndex(e => e.id === id);
        if (index === -1) {
            return res.status(404).json({
                statusCode: 404,
                message: "Data not fount"
            })
        }
        currentData.splice(index,1);
        await write(currentData);
        return res.status(200).json({
            statusCode: 200,
            message: "Success",
            data: {}
        })
    } catch (error) {
        return res.status(500).json({
            statusCode: 500,
            message: error.message || 'Internal server error'
        })
    }
})


const PORT = 3000
app.listen(PORT, () => { console.log("server run in port ", PORT) })