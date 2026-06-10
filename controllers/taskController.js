const Task = require('../models/Task');


const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


const createTask = async (req, res) => {
    try {
        const {text} = req.body;
        if (!text) {
            return res.status(400).json({ message: 'Text is required' });
        }
        const task = await Task.create({ text });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


const updateTask = async (req, res) => {
    try {
        const {id} = req.params;
        const updates = {};
        if (req.body.text !== undefined) updates.text = req.body.text;
        if (req.body.completed !== undefined) updates.completed = req.body.completed;

        const task = await Task.findByIdAndUpdate(id, updates, {
            new: true,         
            runValidators: true 
        });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted', task });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};