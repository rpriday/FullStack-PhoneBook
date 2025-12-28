const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]
const url = `mongodb+srv://dbUser:${password}@phonebook-cluster.rsx4ayx.mongodb.net/Phonebook-cluster`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const phoneBookSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const PhoneBookEntry = mongoose.model('phoneBook', phoneBookSchema)

if(!process.argv[3] || !process.argv[4]){
  // Get all records
  PhoneBookEntry.find({}).then(result => {
    console.log("phonebook:");
    result.forEach(entry => {
      console.log(`${entry.name} ${entry.number}`);
    })
    mongoose.connection.close()
  })
  return
}
// else insert new record

const person = new PhoneBookEntry({
  name: process.argv[3],
  number: process.argv[4],
})

person.save().then(result => {
  console.log(`Added ${person.name} number ${person.number} to phonebook`)
  mongoose.connection.close()
})