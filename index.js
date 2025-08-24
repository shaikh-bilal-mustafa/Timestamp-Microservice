// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

// serve static files
app.use(express.static('public'));

// homepage
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// helper
const isInvalidDate = (date) => date.toUTCString() === "Invalid Date";

// main API endpoint
app.get("/api/:date?", function (req, res) {
  let dateParam = req.params.date;
  let date;

  if (!dateParam) {
    // no param → use current date
    date = new Date();
  } else {
    // try as string
    date = new Date(dateParam);

    // if invalid, try as number
    if (isInvalidDate(date)) {
      date = new Date(parseInt(dateParam));
    }
  }

  // final invalid check
  if (isInvalidDate(date)) {
    return res.json({ error: "Invalid Date" });
  }

  // success
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

// listener
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
