import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// get path and convert into url
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Search all files in the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});