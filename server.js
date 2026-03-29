const express = require("express");
const bodyParser = require("body-parser");
const { exec } = require("child_process");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("views"));




app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

app.post("/predict", (req, res) => {
    const email = req.body.email;       
exec(`python3 model.py "${email}"`, (err, stdout, stderr) => {
    console.log("RAW OUTPUT:", stdout);                
    console.log("STDERR:", stderr);
                                                       
    if (err) {
        return res.send("Error occurred: " + stderr);
    }

    const output = stdout.trim().split(" ");
    console.log("SPLIT OUTPUT:", output);

    const prediction = output[0];
    const probability = parseFloat(output[1]) * 100;

    const result = prediction === "1" ? "Spam" : "Not Spam";

    const color = prediction === "1" ? "red" : "green";

res.send(`
    <html>
    <head>
        <style>
            body {
                font-family: Arial;
                background-color: #f4f4f4;
                text-align: center;
                margin-top: 100px;
            }

            .box {
                background: white;
                padding: 30px;
                width: 400px;
                margin: auto;
                border-radius: 10px;
                box-shadow: 0px 0px 10px gray;
            }

            .result {
                font-size: 24px;
                color: ${color};
                font-weight: bold;
            }

            .confidence {
                font-size: 18px;
                margin-top: 10px;
            }

            a {
                display: inline-block;
                margin-top: 20px;
                text-decoration: none;
                color: blue;
            }
        </style>
    </head>

    <body>
        <div class="box">
            <h2>Result</h2>
            <div class="result">${result}</div>
            <div class="confidence">Confidence: ${probability.toFixed(2)}%</div>
            <a href="/">⬅ Go Back</a>
        </div>
    </body>
    </html>
`);
});

});
 
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
}); 