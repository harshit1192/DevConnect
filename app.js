const express = require("express");
const cors = require("cors");
const PORT = 3000;

const app = express();
app.use(cors());

app.get("/",(req, res) => {
    res.send("Hello from the server ");

});

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});