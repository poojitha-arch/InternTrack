
const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        role: {
            type: String,
            required: true,
            trim: true
        },

        stipend: {
            type: Number,
            default: 0
        },

        deadline: {
            type: Date
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "OA",
                "Interview",
                "Selected",
                "Rejected"
            ],
            default: "Applied"
        },

        interviewDate: {
            type: Date
        },

        notes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Internship = mongoose.model(
    "Internship",
    internshipSchema
);

module.exports = Internship;
