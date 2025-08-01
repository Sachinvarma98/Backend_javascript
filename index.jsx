require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000
 
app.get('/', (req, res) => {
    res.send("Hello World!")
})

app.get('/twitter', (req, res) => {
res.send('hiteshdotcom')
}) 

app.get('/git', (req, res) => {
res.send('my github account is => sachinvarma983999')
})

app.get('/login', (req, res) => {
res.send("please login here")
})

app.get('/instagram' , (req, res) => {
res.send('you can login to instagram form here <button> Click here </button>')
})

app.get('/about' , (req, res) => {
    res.send('<h1> This is the about page </h1>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example port listening on port ${port}`);
})

