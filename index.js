var express = require('Express');
var cookies = require('cookie-parser');
var app = express();



app.use(cookies());
// var things = require('./things.js');

// app.get('/hello', function(req, res){
//    res.send("Hello World!");
// });

// //both index.js and things.js should be in same directory
// app.use('/things', things);


app.get('/', function(req, res){
   // res.cookie('name', 'express').send('cookie set'); //Sets name = express
   res.cookie("token", token, {
  maxAge: 60 * 1000, // 1 min
  httpOnly: true,
  secure: false, // true in production (HTTPS)
  sameSite: "strict",
});
});




app.listen(3000,()=>{
      console.log('Server is running on port 3000');
});