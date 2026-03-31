const express = require('express');
const cors = require('cors');

const port = 3005;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello from server");
});

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});