const express = require('express');
const req = require('express/lib/request');
const app = express();
const port = 3000

app.use('/user/login', (req, res, next) => {
    console.log('Request URL:', req.originalUrl);
    res.send('hello world from user login');
});

app.use('/user', (req, res, next) => {
    console.log('Request URL:', req.originalUrl);
    const token = 'xyz123';
    if ('xyz123' !== token) {
        return res.status(403).send('Forbidden');
    }
    next();
});

app.post('/user/:id', (req, res, next) => {
    res.send('hello world from user post');
});

app.get('/test', (req, res) => {
    res.send('hello world from test');
})

app.post('/test', (req, res) => {
    res.send('hello world from test');
})


app.listen(port, () => {
  console.log(`Dev Tinder app listening on port ${port}`)
})
