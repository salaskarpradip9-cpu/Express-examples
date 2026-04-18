//things.js

var express = require('express');
var router = express.Router();

router.get('/', function(req, res){
   res.send('GET route on things.');
});
router.post('/', function(req, res){
   res.send('POST route on things.');
});

router.post('/user/:id',function(req, res)
{
	res.send("User id:"+req.params.id);
});

//export this router to use in our index.js
module.exports = router;