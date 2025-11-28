const express = require('express')
const db = require('./config/db')
const user = require('./userModel/userModel')
const app = express()

app.use(express.urlencoded())
app.set('view engine', 'ejs')

app.get('/', async (req, res) => {
    const user1 = await user.find({})
    res.render("Home", { user1 })

})

app.post('/insert', async (req, res) => {
    const data = await user.create(req.body)
    res.redirect('/')
})

app.get('/delete', async (req, res) => {
    const id = req.query.id
    await user.findByIdAndDelete(id)
    res.redirect('/')
})

app.get('/edit', async (req, res) => {
    const user1 = await user.findById(req.query.id)
    res.render("Edit", { user1 })
})

app.post('/editData', async (req, res) => {
    await user.findByIdAndUpdate(req.body.id, req.body)
    res.redirect('/')
})

app.listen(6890, () => {
    console.log('server listen')
})