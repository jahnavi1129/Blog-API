const express = require("express");
const app = express();
const postRoutes = require("./routes/posts");
app.use(express.json());
app.use("/posts", postRoutes);
app.get("/", (req, res) => {
    res.send("Blog REST API is Running...");
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});