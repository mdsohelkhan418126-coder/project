const express = require('express');
const app = express();
const PORT = 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// 1. Root Route

app.get('/', (req, res) => {
  res.send('Server Running Successfully');
});

// 2. Simple String Response

app.get('/welcome', (req, res) => {
  res.send('Welcome to Express Learning');
});

// 3. JSON Response

app.get('/student', (req, res) => {
  res.json({
    name: 'John',
    course: 'MERN Stack',
    batch: 13,
  });
});

// 4. GET Request with Query Parameters

app.get('/search', (req, res) => {
  res.json({
    query: req.query,
  });
});

// 5. POST Request  Register (JSON Body)
app.post('/register', (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: 'User registered successfully',
    data: { name, email },
  });
});

// 6. POST Request with URL Query

app.post('/product', (req, res) => {
  const { id } = req.query;
  res.json({
    message: 'Product request received',
    productId: id,
  });
});

// 7. POST Request with Headers

app.post('/login', (req, res) => {
  const username = req.header('username');
  const password = req.header('password');

  res.json({
    message: 'Login data received',
    credentials: {
      username,
      password,
    },
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(` Server is running successfully on http://localhost:${PORT}`);
});
