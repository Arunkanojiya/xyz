import express from 'express';
const app = express();

let users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Doe' }
];

const PORT = 3000;

// Middleware
app.use(express.json());

// Get all users
app.get('/api/users', (req, res) => {
    res.status(200).json({ success: true, data: users });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find((data) => data.id === id);

    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
});

// Create user
app.post('/api/users/create', (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ success: false, message: 'Name is required' });
    }

    const user = { id: users.length + 1, name };
    users.push(user);

    res.status(201).json({ success: true, data: user });
});

// Update user
app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ success: false, message: 'Name is required' });
    }

    const user = users.find((data) => data.id === id);

    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.name = name;
    res.status(200).json({ success: true, data: user });
});

// Delete user
app.delete('/api/users/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const exists = users.some((data) => data.id === id);

    if (!exists) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    users = users.filter((data) => data.id !== id);

    res.status(200).json({ success: true, message: `User with ID ${id} deleted` });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
