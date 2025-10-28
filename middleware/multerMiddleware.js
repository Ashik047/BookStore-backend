const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, "./uploads");
    },
    filename: (req, file, callback) => {
        const fName = `image-${file.originalname}`;
        callback(null, fName);
    }
});

const fileFilter = (req, file, callback) => {
    if (file.mimetype == "image/png" || file.mimetype == "image/jpeg" || file.mimetype == "image/jpg" || file.mimetype == "image/webp") {
        callback(null, true);
    } else {
        callback(null, false);
        return callback(new Error('Accepts only png, jpg and jpeg files.'))
    }
};

const multerConfig = multer({
    storage,
    fileFilter
});

module.exports = multerConfig;