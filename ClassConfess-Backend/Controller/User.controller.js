const User = require("../Model/User.model");
const bcrypt = require('bcrypt');
const { generateToken } = require("../Utility/token.utils");


const createUser = async (req, res) => {
    try {
        const { name, email, password, gender } = req.body;
        let payload = {
            name,
            email: email.toLowerCase(),
            password,
            gender,
        };
        if (!name || !email || !password || !gender) {
            return res.status(400).json({ message: "All fields are required", status: 400 });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists", status: 400 });
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        payload.password = hashedPassword;
        // generate unique pseudo username if not provided
        let baseHandle = 'Confessor' + Math.floor(1000 + Math.random() * 9000);
        let exists = await User.findOne({ pseudoUsername: baseHandle });
        while (exists) {
            baseHandle = 'Confessor' + Math.floor(1000 + Math.random() * 9000);
            exists = await User.findOne({ pseudoUsername: baseHandle });
        }
        payload.pseudoUsername = baseHandle;
        const newUser = new User(payload);
        await newUser.save();
        res.status(201).json({ message: "Sign Up SuccessFully.", user: { _id: newUser._id, name: newUser.name, pseudoUsername: newUser.pseudoUsername, email: newUser.email, gender: newUser.gender } });
    } catch (error) {
        res
            .status(500)
            .json({ message: "Internal Server Error.", error: error.message });
    }
};


const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password'); // Exclude password from the response
        res.status(200).json({ message: "Users fetched successfully", users });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error?.message });
    }
}
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        let data = await User.updateOne({ _id: id }, { $set: req.body })
        if (!data) {
            return res.status(404).json({ message: "User not found." });
        }
        res.status(200).json({ message: "User updated successfully.", user: data });

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error?.message });
    }
}
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error: error?.message });
    }
}
const getUserById = async (req, res) => {
    try {
        const id = req?.user?.id || req?.query?.userId;
        const user = await User.findById(id).select('-password'); // Exclude password from the response
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User fetched successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Error fetching user", error: error?.message });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        const user = await User.findOne({ email: email.toLowerCase() }).lean();
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email and Pasword" });
        }

        if (user) {
            delete user.password;
        }
    const token = generateToken(user); // token still uses original user fields
    res.status(200).json({ message: "Login successful", user, token });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error?.message });
    }
}
module.exports = {
    createUser,
    getAllUsers,
    deleteUser,
    updateUser,
    loginUser,
    getUserById,
}
