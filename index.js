require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('hello')
})

app.get("/about",(req,res)=>{
    res.send('herman')
})
app.get("/login",(req,res)=>{
    res.send('<h1>sare jaha se aasha</h1>')
})
app.get('/youtube',(req,res) => {
    res.send('<h1> youtube khali hai</h1>')
})

app.listen(process.env.PORT,() =>{
    console.log(`example app listening on port ${port}`)
})