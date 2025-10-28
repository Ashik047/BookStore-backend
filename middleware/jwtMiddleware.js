const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {
    const token = req.headers['authorization'].split(" ")[1];

    try {

        const jwtResponse = jwt.verify(token, 'secret');
        // console.log(jwtResponse);
        req.payload = jwtResponse.userName;
        next();

    } catch (err) {
        res.status(401).json("Invalid Token");
    }

    // console.log("Inside jwtMiddleware");
    // next();
};

module.exports = jwtMiddleware;