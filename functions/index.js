const functions = require('firebase-functions');
var http = require('http')
var nodemailer = require('nodemailer')
var express = require('express')
var cors = require('cors')
var bodyParser = require('body-parser');
var url = require('url');

// // Create and Deploy Your First Cloud Functions
// // https://firebase.google.com/docs/functions/write-firebase-functions
//
// exports.helloWorld = functions.https.onRequest((request, response) => {
//  response.send("Hello from Firebase!");
// });

var lock = '1';
var weblock = '1';
var app = express();
//const port = 5000

app.use(cors());

app.use(bodyParser.json()); // support json encoded bodies
app.use(bodyParser.urlencoded({ extended: true })); // support encoded bodies

app.post('/mail', function (req, res) {
  if(lock==='1'){
    try{
      res.writeHead(200, {'Content-Type': 'application/json'});

      var c = req.body;
      console.log(c);
      //console.log(req);

      var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'minmukhiltechnologies@gmail.com',
          pass: 'Maya$123'
        }
      });

      var mailOptions = {
        from: 'minmukhiltechnologies@gmail.com',
        to: 'minmukhiltechnologies@gmail.com',
        subject: c.subject,
        text: 'Name : '+c.name+'\n\nEmail : '+c.email+'\n\nPhone : '+c.phone+'\n\nAddress :\n '+c.addr+'\n\nMessage :\n '+c.msg
      };

      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          console.log(error);
          res.end('error1 '+error);
        } else {
          console.log(info.response);
          res.end('Email sent: ' + info.response);
        }
      });
    }catch(e){
      res.end("error "+e);
    }
  }else{
    res.end("error2");
  }
})

app.get('/lock', function (req, res) {
  res.writeHead(200, {'Content-Type': 'application/json'});
  lock = req.param('lock');
  res.end(lock);
})

app.get('/weblock', function (req, res) {
  res.writeHead(200, {'Content-Type': 'application/json'});
  weblock = req.param('weblock');
  res.end(weblock);
})

app.get('/lockcheck', function (req, res) {
  res.end(lock);
})

app.get('/webcheck', function (req, res) {
  res.end(weblock);
})

//app.listen(port, () => console.log(`App listening on port ${port}!`))

exports.app = functions.https.onRequest(app);
