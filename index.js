require("dotenv").config()  // not initialized into a variable as it is not used anywhere else
const express = require("express");
const bookstoreServer = express();
const PORT = process.env.PORT || 4000;
const cors = require("cors");
const route = require("./routes");
// const appMiddleware = require("./middleware/appMiddleware");

require("./databaseConnection"); // this is also not used anywhere else

bookstoreServer.use(cors());
bookstoreServer.use(express.json());
// bookstoreServer.use(express.urlencoded({ extended: true }));
// bookstoreServer.use(appMiddleware);
bookstoreServer.use(route);
bookstoreServer.use("/uploads", express.static("./uploads"));
bookstoreServer.use("/pdfUploads", express.static("./pdfUploads"));

bookstoreServer.listen(PORT, () => {
    console.log(`Server is listening at port ${PORT}`);
});