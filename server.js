const express = require("express");
const app = express();
const https = require("https");

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", function(request, response) {
  https
    .get("https://forbes400.herokuapp.com/api/forbes400?limit=100", resp => {
      let data = "";

      resp.on("data", chunk => {
        data += chunk;
      });

      resp.on("end", () => {
        let parsedData = JSON.parse(data);
        /* filter results to only display American citizens */
        const americans = parsedData.filter(
          person => person.countryOfCitizenship == "United States"
        );

        response.render(__dirname + "/public/index", {
          billionaires: americans
        });
      });
    })
    .on("error", err => {
      console.log("Error: " + err.message);
    });
});

app.get("*", function(request, response) {
  response.sendFile(__dirname + "/public/404.html");
});

var listener = app.listen(process.env.PORT, function() {
  console.log("Your app is listening on port " + listener.address().port);
});
