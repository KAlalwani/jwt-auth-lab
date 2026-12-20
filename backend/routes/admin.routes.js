const router = require("express").Router()
const verifyToken = require("../middleware/verifyToken")
const isAdmin = require("../middleware/isAdmin")
const adminController = require("../controllers/admin.controller")

router.get("/", verifyToken, isAdmin, adminController.getAllUsers)

router.post(
  "/toggle-admin/:userId",
  verifyToken,
  isAdmin,
  adminController.toggleAdmin
)

router.post(
  "/delete-user/:userId",
  verifyToken,
  isAdmin,
  adminController.deleteUser
)

module.exports = router
