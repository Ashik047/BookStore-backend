const users = require("../model/userModel");
const jwt = require('jsonwebtoken');

//register
exports.registerController = async (req, res) => {

    const { username, email, password } = req.body;
    // console.log(username, email, password);

    try {
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            res.status(400).json("Already registered user!");
        } else {
            const newUser = new users({
                username,
                email,
                password,
                profile: "",
                bio: ""
            });
            await newUser.save();
            res.status(200).json(newUser);
        }
    } catch (err) {
        res.status(500).json(err);
    }
}

// login

exports.loginController = async (req, res) => {

    const { username, password } = req.body;
    // console.log(username, password);
    try {
        const existingUser = await users.findOne({ username })
        if (existingUser) {
            if (existingUser.password == password) {
                const token = jwt.sign({ userName: existingUser.username }, 'secret');
                res.status(200).json({ existingUser, token });
            } else {
                res.status(401).json("Incorrect Credentials");
            }
        } else {
            res.status(404).json("Incorrect Credentials");
        }
    } catch (err) {
        res.status(500).json("Something went wrong");
    }

}
// google login

exports.googleLoginController = async (req, res) => {

    const { username, email, password, photo } = req.body;
    // console.log(username, password);
    try {
        const existingUser = await users.findOne({ username })
        if (existingUser) {

            const token = jwt.sign({ userName: existingUser.username }, 'secret');
            res.status(200).json({ existingUser, token });

        } else {
            const newUser = new users({
                username,
                email,
                password,
                profile: photo,
                bio: ""
            });
            await newUser.save();
            const token = jwt.sign({ userName: newUser.username }, 'secret');
            res.status(200).json({ existingUser: newUser, token });
        }
    } catch (err) {
        res.status(500).json("Something went wrong");
    }

}

exports.getAllUserContoller = async (req, res) => {
    const userName = req.payload
    try {
        const allUsers = await users.find({ username: { $ne: userName } })
        res.status(200).json(allUsers)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

exports.editAdminProfileController = async (req, res) => {
    const { email, password, profile } = req.body;
    const prof = req.file ? req.file.filename : profile;
    const username = req.payload;

    try {
        const adminDetails = await users.findOneAndUpdate({ username }, { username, email, password, profile: prof }, { new: true });
        // console.log(email);

        res.status(200).json(adminDetails);
    }
    catch (err) {
        res.status(500).json(err)
    }
}
exports.editUserProfileController = async (req, res) => {
    const { email, password, profile, bio } = req.body;
    const prof = req.file ? req.file.filename : profile;
    const username = req.payload;
    try {
        const userDetails = await users.findOneAndUpdate({ username }, { username, email, password, profile: prof, bio }, { new: true });
        // console.log(email);

        res.status(200).json(userDetails);
    }
    catch (err) {
        res.status(500).json(err)
    }
}