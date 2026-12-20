const router = require("express").Router()
const verifyToken = require("../middleware/verifyToken")
const entryController = require("../controllers/entries.controller")

router.post("/", verifyToken, entryController.createEntry)

router.get("/", entryController.getEntries)

router.get("/my-entries", verifyToken, entryController.getMyEntries)

router.get("/:entryId", verifyToken, entryController.getOneEntry)

router.put("/:entryId", verifyToken, entryController.updateEntry)

router.delete("/:entryId", verifyToken, entryController.deleteEntry)

module.exports = router
