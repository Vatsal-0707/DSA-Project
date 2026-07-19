const express = require("express");
const cors = require("cors");
const routeController = require("./routeController");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/findRoute", routeController.findRoute);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});