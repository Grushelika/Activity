import users from '../models/userModels.js';

const getUsers = (req, res) => {
    res.status(200).json(users);
};

const getUserById = (req, res) => {
    const userId = parseInt(req.params.id);

    const user = users.find(u => u.id === userId);

    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ message: `User with ID ${userId} not found` });
    }
};

export { getUsers, getUserById };
