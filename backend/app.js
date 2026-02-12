// Entry point for backend application
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Employee Management System Backend');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
