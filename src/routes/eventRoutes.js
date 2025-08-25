const express = require("express");
const { createEvent, getAllEvents, getEventById, updateEvent, deleteEvent } = require("../controllers/eventController");
const auth = require("../middlewares/authVerification");
const upload = require("../middlewares/fileUpload");

const router = express.Router();

router.post("/", auth, upload.single("eventBanner"), createEvent);
router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.put("/:id", auth, updateEvent);
router.delete("/:id", auth, deleteEvent);

module.exports = router;