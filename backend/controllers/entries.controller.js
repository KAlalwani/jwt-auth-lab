const Entry = require("../models/Entry")

async function createEntry(req, res) {
  try {
    const { title, entryBody, isPublic } = req.body
    const createdEntry = await Entry.create({
      title,
      entryBody,
      isPublic,
      owner: req.user._id,
    })
    res.status(201).json(createdEntry)
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message })
    }
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function getEntries(req, res) {
  try {
    const publicEntries = await Entry.find({ isPublic: true })
    res.status(200).json(publicEntries)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function getMyEntries(req, res) {
  try {
    const myEntries = await Entry.find({ owner: req.user._id })
    res.status(200).json(myEntries)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function getOneEntry(req, res) {
  try {
    const foundEntry = await Entry.findById(req.params.entryId)

    if (!foundEntry) {
      return res.status(404).json({ message: "Entry Not Found" })
    }

    if (!foundEntry.owner.equals(req.user._id)) {
      return res
        .status(403)
        .json({ message: "You are not able to edit this entry" })
    }

    res.status(200).json(foundEntry)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function updateEntry(req, res) {
  try {
    const foundEntry = await Entry.findById(req.params.entryId)

    if (!foundEntry) {
      return res.status(404).json({ message: "Entry Not Found" })
    }

    if (!foundEntry.owner.equals(req.user._id)) {
      return res
        .status(403)
        .json({ message: "You are not able to edit this entry" })
    }

    const { title, entryBody, isPublic } = req.body
    const updatedEntry = await Entry.findByIdAndUpdate(
      req.params.entryId,
      { title, entryBody, isPublic },
      { returnDocument: "after", runValidators: true }
    )
    res.status(200).json(updatedEntry)
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message })
    }
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

async function deleteEntry(req, res) {
  try {
    const foundEntry = await Entry.findById(req.params.entryId)

    if (!foundEntry) {
      return res.status(404).json({ message: "Entry Not Found" })
    }

    if (!foundEntry.owner.equals(req.user._id)) {
      return res
        .status(403)
        .json({ message: "You are not able to delete this entry" })
    }

    await Entry.findByIdAndDelete(req.params.entryId)
    res.sendStatus(204)
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Internal Server Error" })
  }
}

module.exports = {
  createEntry,
  getEntries,
  getMyEntries,
  getOneEntry,
  updateEntry,
  deleteEntry,
}
