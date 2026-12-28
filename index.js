const express = require('express');
const app = express();
app.use(express.json());
let students = [
    { id: 1, name: "Omika", age: 20, rollNo: 1 },
    { id: 2, name: "Jivisha", age: 22, rollNo: 2 },
    { id: 3, name: "Kavish", age: 21, rollNo: 3 }
];
app.get('/students', (req, res) => {
    res.json(students);
});
app.post('/students', (req, res) => {
    const student = { id: students.length + 1, name, age, rollNo };
    students.push(student);
    res.send('Student added successfully');
});
app.put('/students/:id', (req, res) => {
    const { id } = req.params;
    const studentIndex = students.findIndex(student => student.id === parseInt(id));

    if (studentIndex === -1) {
        return res.status(404).send('Student not found');
    }

    students[studentIndex] = { ...students[studentIndex], name, age, rollNo };
    res.send('Student updated successfully');
});
app.delete('/students/:id', (req, res) => {
    const id=parseInt(req.params.id);
    students=students.filter(s=>s.id!==id);
    res.send('Student deleted successfully');
});


app.listen(3003, () => {
    console.log('Server running on http://localhost:3003');
});