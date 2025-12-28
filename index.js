require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const app = express()
const cors = require('cors')
const PhoneBookEntry = require('./models/phonebookEntry')

app.use(express.static('dist'))
app.use(express.json())
app.use(cors())

morgan.token('body', (request) => {
  return request.method === 'POST' ? JSON.stringify(request.body) : ''
})
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
// app.use(requestLogger)

let persons = [
  { 
    "id": "1",
    "name": "Arto Hellas", 
    "number": "040-123456"
  },
  { 
    "id": "2",
    "name": "Ada Lovelace", 
    "number": "39-44-5323523"
  },
  { 
    "id": "3",
    "name": "Dan Abramov", 
    "number": "12-43-234345"
  },
  { 
    "id": "4",
    "name": "Mary Poppendieck", 
    "number": "39-23-6423122"
  }
]

app.get('/api/persons', (request, response) => {
  PhoneBookEntry.find({}).then(entries => {
    response.json(entries)
  })
})

app.get('/api/persons/:id', (request, response) => {
  PhoneBookEntry.findById(request.params.id).then(entries => {
    response.json(entries)
  }).catch(error => {
    console.log('error message: ', error.message);
    response.status(404)
  })  
})

app.get('/api/info', (request , response) => {
  PhoneBookEntry.find({}).then(entries => {
    response.send(
    `<div><p>Phone book has info for ${entries.length} people<p/><p>${new Date().toISOString()}<p/><div/>`
    )
  })
})

app.delete('/api/persons/:id', (request, response) => {
  PhoneBookEntry.findByIdAndDelete(request.params.id).then(deleted => {
    console.log('deleted:', deleted)
    response.status(204).end()
  }).catch(error => {
    response.status(404).end()
    console.log('failed to delete entry');
  })
})


app.post('/api/persons', (request, response) => {
  const body = request.body

  if (!body.name || !body.number) {
    return response.status(400).json({ error: 'content missing' })
  }

  const person = new PhoneBookEntry({
    name: body.name,
    number: body.number,
  })

  person.save().then(savedPerson => {
    response.json(savedPerson)
  })
})

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})




// you have just finished implementing the proxy SO:

// You are now able to deploy fully through render

// and you can run "npm start" here and "npm run dev" on the front end to get a developer enviroment too