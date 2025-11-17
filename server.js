const express = require('express')
const app = express()

app.use(express.json())
let users = [
	{ id: 1, name: 'Javohir', age: 50 },
	{ id: 2, name: 'Otkirbek', age: 60 },
	{ id: 3, name: 'Suhrobek', age: 65 },
	{ id: 4, name: 'Alisher', age: 20 },
]
let cars = [
	{ id: 1, name: 'Mers 221', year: 2000 },
	{ id: 2, name: 'BMW x7', year: 2020 },
	{ id: 3, name: 'Malibu', year: 2025 },
]

app.get('/', (req, res) => {
	res.send('Salom,  Xush kelibsiz')
})
app.get('/users', (request, response) => {

	response.send(users)
})
app.get('/users/:id', (req, res) => {
    let user = users.find(el => el.id == req.params.id)
    if(!user) res.send("User topilmadi")
    res.send(user)
})
app.get('/cars/:id', (req, res) => {
    let id =  req.params.id
    let car = cars.find(el => el.id == id)
    if(!car) res.send("Car topilmadi")
    res.send(car)
})

app.get('/cars', (req, res) => {
    res.send(cars)
})


app.post('/users', (req, res) => {
    let user = req.body
    user.id = users[users.length - 1].id + 1
    users.push(user)
    res.send({
        message: "Success",
        users
    })
})

app.listen(3000, () => console.log('this server is working on *3000'))
