require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const root = __dirname;

app.get('/',           (_req, res) => res.sendFile(path.join(root, 'view/pages/top/index.html')));
app.get('/profile',    (_req, res) => res.sendFile(path.join(root, 'view/pages/profile/index.html')));
app.get('/works',      (_req, res) => res.sendFile(path.join(root, 'view/pages/works/index.html')));
app.get('/works/:page', (req, res) => res.sendFile(path.join(root, 'view/pages/works', req.params.page)));
app.get('/read-books', (_req, res) => res.sendFile(path.join(root, 'view/pages/read-books/index.html')));

app.use(express.static(root));

const PORT = parseInt(process.env.PORT || '3000', 10);
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
