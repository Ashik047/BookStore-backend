const jobs = require('../model/jobModel')

exports.addJobController = async (req, res) => {
    const { title, location, jType, salary, qualification, experience, description } = req.body
    // console.log(title, location, jType, salary, qualification, experience, description);

    try {
        const existingJob = await jobs.findOne({ title: title, location: location })
        if (existingJob) {
            res.status(400).json("Job Already Exists")
        }
        else {
            const newJob = new jobs({ title, location, jType, salary, qualification, experience, description })
            await newJob.save()
            res.status(200).json(newJob)
        }
    } catch (error) {
        res.status(500).json({ message: error })
    }
}
exports.getAllJobsController = async (req, res) => {
    const { search } = req.query;
    try {
        const query = {
            title: {
                $regex: search, $options: "i"
            }
        };
        const allJobs = await jobs.find(query);
        res.status(200).json(allJobs);
    } catch (error) {
        res.status(500).json({ message: error });
    }
}
exports.deleteJobController = async (req, res) => {
    const { id } = req.params;
    try {

        const allJobs = await jobs.findByIdAndDelete({ _id: id });
        res.status(200).json("Job Post Deleted Successfully");
    } catch (error) {
        res.status(500).json({ message: error });
    }
}