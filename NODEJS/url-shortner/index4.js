import express from "express";
const app = express()
const PORT = 4000;

let friend = [
    { id: 1, name: "arun" },
    { id: 2, name: "hardik" }
]
app.use(express.json());
//all product fetch

app.get('/api/friend', (req, res) => {
    res.json({ friend })
})

// fetch product by id
app.get('/api/friend/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const friends = friend.find((data) => data.id === id)
    if (!friends) {
        res.status(400).json({
            success: false,
            message: "Friend is not found"
        })
    }
    res.status(200).json({
        success: true,
        data: friends
    })
})
// create the friend
app.post('/api/friend/', (req, res) => {

    const { name } = req.body;
    const friends = {
        id: friend.length + 1,
        name: name
    }
    friend.push(friends)
    res.json({ success: true, data: friends })

})
//update the friend
app.patch('/api/friend/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { name } = req.body
    const updateOne = friend.find((data) => data.id === id)
    if (!updateOne) {
        return res.status(404).json({
            success: false,
            message: "Friend not found"
        });
    }
    updateOne.name = name

    res.json({ success: true, data: updateOne })

})

// delete the friend 
app.delete('/api/friend/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const deletedd = friend.filter((data) => data.id !== id);
    friend = deletedd
    res.status(200).json({
        success: true,
        data: deletedd,
        message: "deleted"

    })
})


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})