import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        subject: {
            type: String,
            required: true,
            trim: true
        },

        message: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength:200
        }
    },
    {
        timestamps: true
    }
);

const messageModel = mongoose.model("Message", messageSchema);

export default messageModel;