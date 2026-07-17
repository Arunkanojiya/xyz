import express from "express";

const app = express();
const PORT = 5000;

const users = [
    { id: 1, name: "arun", work: "mern-stack" },
    { id: 2, name: "rahul", work: "web" },
]

//middleware
app.use(express.json());
//get user
app.get('/user', (req, res) => {
    res.json(users);
})
//get user by id
app.get('/api/user/:id', (req, res) => {
    const id = req.params.id;
    const user = users.find((user) => user.id == id);
    res.json({user});
})
//create user
app.post('/api/user/create', (req, res) => {
   const body = req.body;
   const user = {
    id : users.length + 1,
    name : body.name,
    work:body.work
   }
   users.push(user);
  res.status(201).json({
    success: true,
    message: 'User created successfully!',
    data: user
  });
})
//update user
app.patch('/api/user/:id', (req, res) => {
    const id = req.params.id;
    const body = req.body;
    const user = users.find((user) => user.id == id);
    if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
}
    user.name = body.name;
    user.work = body.work;
    res.status(200)
    .json({
        success: true,
        message: 'User updated successfully!',
        data: user
    })
})
// delete
app.delete('/api/user/:id', (req, res) => {
    // parseInt converts string to number
    const id = parseInt(req.params.id);
    // const index = users.findIndex((index) => index.id == id);
    // const deleted = users.splice(index,1)
    const deleted = users.filter((data)=> data.id !== id)
    users = deleted
    res.status(200)
    .json({
        success: true,
        message: 'User deleted successfully!',
        data: deleted
    })
})
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})