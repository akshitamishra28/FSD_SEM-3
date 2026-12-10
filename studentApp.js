
const express = require('express');

const mongoose = require('mongoose');

const app = express();

app.use(express.json());

mongoose
  .connect('mongodb://localhost:27017/studentDB')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB error:', err.message));


const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
});

const Student = mongoose.model('Student', studentSchema, 'students');

app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        console.log("Students found:", students);
        res.json(students);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/students', async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);
});
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );

        if (!student)
            return res.status(404).json({ message: 'Student not found' });

        res.json(student);

    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student)
            return res.status(404).json({ message: 'Student not found' });

        res.json({ message: 'Student deleted', student });

    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});