const jwt = require('jsonwebtoken');

const jwtAdminMiddleware = (req, res, next) => {
    const token = req.headers['authorization'].split(" ")[1];
    // console.log(token);

    try {

        const jwtResponse = jwt.verify(token, 'secret');
        // console.log(jwtResponse);
        req.payload = jwtResponse.userName;
        if (jwtResponse.userName == 'Admin') {
            next()
        } else {
            res.status(401).json('Invalid User')
        }

    } catch (err) {
        res.status(401).json("Invalid Token");
    }
}

module.exports = jwtAdminMiddleware


