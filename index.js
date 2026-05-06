const express = require('express');
const app = express();
const port = 4190;
const students = [
    {
        id: 2,
        name: 'John',
        age: 23,
        course: 'Network Engineering'
    },
    {
        id: 3,
        name: 'Samuel',
        age: 22,
        course: 'Cyber Security'
    },
    {
        id: 4,
        name: 'Daniel',
        age: 24,
        course: 'Computer Science'
    },
    {
        id: 5,
        name: 'Don',
        age: 21,
        course: 'Blockchain'
    },
    {
        id: 7,
        name: 'Sarah',
        age: 26,
        course: 'Crypto'
    },
    {
        id: 12,
        name: 'Franklin',
        age: 24,
        course: 'Forex'
    },
    {
        id: 19,
        name: 'Rebecca',
        age: 22,
        course: 'Food Engineering'
    },
    {
        id: 10,
        name: 'Nike',
        age: 22,
        course: ' Business Administration'
    },
    {
        id: 8,
        name: 'Felix',
        age: 22,
        course: 'Architecture'
    },
    {
        id: 31,
        name: 'Solomon',
        age: 22,
        course: 'Cloud computing'
    },
]

app.get('/', (req, res) => {
    res.send('Welcome to my Express server!')
})

app.get('/api', (req, res) => {
    res.json(students)
})

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/index.html')
    console.log(__dirname);
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})