var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    //write auth functionalities - make use of utils/auth file to write the functions
  res.status(200).json({sucess: true})
});

module.exports = router;
