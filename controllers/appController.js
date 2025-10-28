const applications = require("../model/appModel");

exports.addApplicationsController = async (req, res) => {
    const { fullname, jobTitle, qualification, email, phone, coverletter } = req.body;
    const resume = req.file.filename;
    try {
        const existingApplication = await applications.findOne({ jobTitle, email });
        if (existingApplication) {
            res.status(400).json("Already applied to this post");
        } else {
            const newApplication = new applications({
                fullname, jobTitle, qualification, email, phone, coverletter, resume
            });
            await newApplication.save();
            res.status(200).json(newApplication);
        }
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.getAllApplicationController = async (req, res) => {

    try {
        const allApplications = await applications.find();
        res.status(200).json(allApplications);
    } catch (err) {
        res.status(500).json(err);
    }
};