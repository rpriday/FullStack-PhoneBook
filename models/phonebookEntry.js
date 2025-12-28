// Database setup
const mongoose = require('mongoose')

mongoose.set('strictQuery',false)

const url = process.env.MANGODB_URI

console.log('connecting to', url);
mongoose.connect(url, { family: 4 }).then(result => {
    console.log('Connecting to ManagoDB');
  }).catch(error => {
    console.log('error connecting to MangoDB: ', error.message);
    
  })

// Database schema definititon
const phoneBookSchema = new mongoose.Schema({
  name: String,
  number: String,
})
// Removing mangoDB versioning and id from returned object
phoneBookSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('phoneBook', phoneBookSchema)