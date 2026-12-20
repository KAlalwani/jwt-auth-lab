const User = require("../models/User")

async function getAllUsers(req, res) {
  try {
    const allUsers = await User.find({ isDeleted: false })
    res.status(200).json(allUsers)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function toggleAdmin(req, res) {
  try {
    const foundUser = await User.findById(req.params.userId)

    if (!foundUser) {
      return res.status(404).json({ message: "User Not Found" })
    }

    foundUser.role = foundUser.role === "admin" ? "user" : "admin"
    await foundUser.save()
    res.status(200).json(foundUser)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

// soft delete
async function deleteUser(req, res) {
  try {
    const deletedUser = await User.findByIdAndUpdate(
      req.params.userId,
      { isDeleted: true },
      { returnDocument: "after" }
    )

    if (!deletedUser) {
      return res.status(404).json({ message: "User Not Found" })
    }
    res.status(200).json(deletedUser)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

module.exports = {
  getAllUsers,
  toggleAdmin,
  deleteUser,
}
