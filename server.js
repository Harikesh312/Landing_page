// server.js
const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

// 1. DEFINE THE APPLICATION INSTANCE
const app = express();
const PORT = process.env.PORT || 3000;

// 2. CONFIGURE EJS AND LAYOUTS (CRITICAL ORDER)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Explicitly set the default layout file
app.set('layout', 'layouts/main'); 
// Apply the layout middleware
app.use(expressLayouts); 

// 3. SERVE STATIC FILES (CSS, IMAGES)
app.use(express.static(path.join(__dirname, 'public')));

// 4. DEFINE THE ROUTE for the landing page
app.get('/', (req, res) => {
    res.render('index', {
        // Data passed to the index.ejs template
        title: 'Adhyayan.ai: The AI Assessment & Integrity Platform',
        features: [
            "Source-Grounded Subjective Grading",
            "80% Grading Time Reduction",
            "Native AI-Writing Detection",
            "Curriculum-Aligned Assessment Generation"
        ]
    });
});

// 5. START THE SERVER
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
}); 