
const Internship = require("../models/Internship");

// CREATE INTERNSHIP
const createInternship = async (req, res) => {
    try {
        const {
            company,
            role,
            stipend,
            deadline,
            status,
            interviewDate,
            notes
        } = req.body || {};

        if (!company || !role) {
            return res.status(400).json({
                success: false,
                message: "Company and role are required"
            });
        }

        const internship = await Internship.create({
            user: req.userId,
            company,
            role,
            stipend,
            deadline,
            status,
            interviewDate,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Internship added successfully",
            internship
        });

    } catch (error) {
        console.error("Create Internship Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create internship"
        });
    }
};

// GET ALL INTERNSHIPS
const getInternships = async (req, res) => {
    try {
        const internships = await Internship.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: internships.length,
            internships
        });

    } catch (error) {
        console.error("Get Internships Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch internships"
        });
    }
};

// UPDATE INTERNSHIP
const updateInternship = async (req, res) => {
    try {
        const { id } = req.params;

        // Find internship belonging to logged-in user
        const internship = await Internship.findOne({
            _id: id,
            user: req.userId
        });

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found"
            });
        }

        // Update only the fields sent by the user
        const allowedFields = [
            "company",
            "role",
            "stipend",
            "deadline",
            "status",
            "interviewDate",
            "notes"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                internship[field] = req.body[field];
            }
        });

        await internship.save();

        return res.status(200).json({
            success: true,
            message: "Internship updated successfully",
            internship
        });

    } catch (error) {
        console.error("Update Internship Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update internship"
        });
    }
};


// GET DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
    try {
        const stats = await Internship.aggregate([
            {
                $match: {
                    user: new (require("mongoose").Types.ObjectId)(
                        req.userId
                    )
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const dashboard = {
            total: 0,
            Applied: 0,
            OA: 0,
            Interview: 0,
            Selected: 0,
            Rejected: 0
        };

        stats.forEach((item) => {
            dashboard[item._id] = item.count;
            dashboard.total += item.count;
        });

        return res.status(200).json({
            success: true,
            dashboard
        });

    } catch (error) {
        console.error("Dashboard Stats Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};


const searchInternships = async (req, res) => {
    try {
        const { search, status } = req.query;

        // Only fetch the logged-in user's internships
        const filter = {
            user: req.userId
        };

        // Search company or role
        if (search) {
            filter.$or = [
                { company: { $regex: search, $options: "i" } },
                { role: { $regex: search, $options: "i" } }
            ];
        }

        // Filter by application status
        if (status) {
            filter.status = status;
        }

        const internships = await Internship.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: internships.length,
            internships
        });

    } catch (error) {
        console.error("Search Internships Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to search internships"
        });
    }
};


// EXPORT BOTH FUNCTIONS
module.exports = {
    createInternship,
    getInternships,
    updateInternship,
    getDashboardStats,
    searchInternships
};