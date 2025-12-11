var express = require('express');
var router = express.Router();

/* GET users listing. */
// router.get('/', function(req, res, next) {
//   res.send('respond with a resource');
// });

var user = require('../models/user');
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');

router.post("/registration", (req, res) => {
  user.findOne({ userName: req.body.userName })
    .then(async (data) => {
      if (data) {
        res.send({ "Status": "Username already exists" })
      }
      else {
        var userdata = new user({
          userName: req.body.userName,
          password: await bcrypt.hash(req.body.password, 10),
          email: req.body.email,
          phone: req.body.phone,
          role: req.body.role
        })
        userdata.save()
          .then(() => res.send({ "Status": "User registered!..." }))
          .catch(() => { res.send({ "Status": "Somthing went wrong" }) })
      }
    })
    .catch(() => res.send({ "Status": "Somthing went wromg" }))
})

router.post("/login", (req, res) => {
  user.findOne({ userName: req.body.userName })
    .then(async (data) => {
      if (data) {
        if (await bcrypt.compare(req.body.password, data.password)) {
          const token = await jwt.sign({ userId: data._id }, "12345", { expiresIn: '1h' });
          res.send({ "Status": "Login success", "userId": data._id, "role": data.role, "token": token })
        }
        else {
          res.send({ "Status": "Username or password incorrect" })
        }
      }
      else {
        res.send({ "Status": "User not found" })
      }
    })
})

module.exports = router;
