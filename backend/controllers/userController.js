import { User } from "../model/userModel.js";

export const getUserController = async (req, res) => {
  try {
    const users = await User.find({});

    if (users.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No users found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Users fetched successfully",
      users,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Internal server Error",
    });
  }
};
