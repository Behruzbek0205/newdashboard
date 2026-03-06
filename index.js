const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");
const userRouter = require("./routes/userRoute");
const adminpayRouter = require("./routes/adminpayRoute");
const adminRouter = require("./routes/adminRoute");
const addressRouter = require("./routes/addressRoute");
const addcardRouter = require("./routes/addcardRoute");
const productRouter = require("./routes/priceRoute");
// const likedRouter = require("./routes/likedcardRoute")
dotenv.config();

const index = express();
const PORT = process.env.PORT || 5432;

index.use(express.json());
index.use(cors({ origin: "*" }));
index.use("/user", userRouter);
index.use("/adminpay", adminpayRouter);
index.use("/admin", adminRouter);
index.use("/address", addressRouter);
index.use("/card", addcardRouter);
index.use("/product", productRouter);
// index.use("/liked", likedRouter);
setupSwagger(index);

sequelize
  .sync()
  .then(() => {
    console.log(" Database ulandi");
    index.listen(PORT, () => {
      console.log(` Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("DB xatosi", err));

