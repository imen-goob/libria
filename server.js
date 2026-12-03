require("dotenv").config();
const express=require("express");
const cors=require("cors");
const app=express();

const db_connect=require("./connect_db");
db_connect();
app.use(cors());
app.use(express.json());
app.use("/user", require("./routes/user"));
app.use("/product", require("./routes/product"));
app.use("/order", require("./routes/order"));
const PORT=process.env.PORT || 5000;
app.listen(PORT, (err)=>err?console.log(err):console.log("server is running"));
