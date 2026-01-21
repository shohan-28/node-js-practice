const express = require('express')
const cors = require('cors');

const app = express();

app.use(cors());

const rootCall = (req, res) => res.send("Node ami onek valo");

let user = ["Shohan", "Subbir", "Alid", "Abir", "Manik"];

app.get('/', (req, res) => {
  const fruits = {
    product: "Apple",
    price: 200
  }
  res.send(fruits);
});

app.get('/banana', (req, res) => {
  const banana = {
    product: "sorbi banana",
    price: 150
  }
  res.send(banana);
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  const name = user[id];
  
  res.send({id, name});
});

 app.listen(3000, () => console.log("listening to port 3000"))
