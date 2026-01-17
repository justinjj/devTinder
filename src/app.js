const express = require('express');
const app = express();
const port = 3000

app.get('/test', (req, res) => {
    res.send('hello world from test');
})

app.post('/test', (req, res) => {
    res.send('hello world from test');
})


app.listen(port, () => {
  console.log(`Dev Tinder app listening on port ${port}`)
})
