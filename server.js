require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const Plant = require('./models/plant')
const methodOverride = require('method-override')

const app = express()

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB')
})

app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))

app.get('/test', (req,res)=>{
  res.send('Server working')
})
app.get('/plants/new', (req,res)=>{
  res.render('new')
})
app.get('/plants', async (req,res)=>{
  const plants = await Plant.find()
  res.render('index',{plants})
})
app.get('/plants/:id', async (req,res)=>{
  const plant = await Plant.findById(req.params.id)
  res.render('show',{plant})
})

app.post('/plants', async (req,res)=>{
  await Plant.create(req.body)
  res.redirect('/plants')
})
app.delete('/plants/:id', async (req,res)=>{
  await Plant.findByIdAndDelete(req.params.id)
  res.redirect('/plants')
})
app.get('/plants/:id/edit', async (req,res)=>{
  const plant = await Plant.findById(req.params.id)
  res.render('edit',{plant})
})
app.put('/plants/:id', async (req,res)=>{
  await Plant.findByIdAndUpdate(req.params.id, req.body)
  res.redirect(`/plants/${req.params.id}`)
})
app.listen(3000, () => {
  console.log('Server running on port 3000')
})