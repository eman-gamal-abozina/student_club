import messageModel from "../../DB/models/message.model.js";

export const createMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body ?? {};

        // Check required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check empty values
        if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
            return res.status(400).json({ message: "Fields cannot be empty" });
        }

        const newMessage = await messageModel.create({
            name,
            email,
            subject,
            message
        });

        return res.status(201).json({
            message: "Message created successfully",
            data: newMessage
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};
