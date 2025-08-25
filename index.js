// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));

// serve static files
app.use(express.static('public'));

// basic routing
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// simple hello API endpoint
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

// timestamp microservice endpoint
app.get("/api/:date?", function (req, res) {
  let dateParam = req.params.date;

  let date;

  if (!dateParam) {
    // no date provided, use current date
    date = new Date();
  } else if (/^\d+$/.test(dateParam)) {
    // if dateParam is all digits, treat as Unix timestamp (milliseconds)
    date = new Date(parseInt(dateParam));
  } else {
    // otherwise, treat as date string
    date = new Date(dateParam);
  }

  if (date.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
  } else {
    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });
  }
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
