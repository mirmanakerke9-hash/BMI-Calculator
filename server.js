
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Serve CSS files
app.use(express.static(path.join(__dirname, 'public')));

// GET route - display the form
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>BMI Calculator</h1>
                <p>Calculate your Body Mass Index</p>

                <form action="/calculate-bmi" method="POST">
                    <label>Weight (kg)</label>
                    <input type="number" name="weight"
                           step="any" min="0" required
                           placeholder="Enter your weight">

                    <label>Height (m)</label>
                    <input type="number" name="height"
                           step="any" min="0" required
                           placeholder="Enter your height">

                    <button type="submit">Calculate BMI</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// POST route - calculate BMI
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Server-side validation
    if (
        req.body.weight === undefined ||
        req.body.weight.trim() === '' ||
        req.body.height === undefined ||
        req.body.height.trim() === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h2>Invalid input!</h2>
            <p>Please enter valid positive numbers.</p>
            <a href="/">Go back</a>
        `);
    }

    // BMI formula
    const bmi = weight / (height **2);
    const result = bmi.toFixed(2);

    // Determine BMI category
    let category = '';
    let color = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#D66B99';
} else if (bmi < 25) {
    category = 'Normal weight';
    color = '#C04F83';
} else if (bmi < 30) {
    category = 'Overweight';
    color = '#B94F83';
} else {
    category = 'Obese';
    color = '#A83D70';
}

    // Return result
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>

                <h2 style="color: ${color};">
                    BMI: ${result}
                </h2>

                <h3 style="color: ${color};">
                    ${category}
                </h3>

                <a class="back-button" href="/">
                    Calculate Again
                </a>
            </div>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
