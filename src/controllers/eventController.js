const Event = require("../models/eventModel");
const fs = require("fs");
const path = require("path");

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, organizerName } = req.body;
    const eventBanner = req.file ? `/uploads/${req.file.filename}` : null;

    const newEvent = new Event({
      title,
      description,
      date,
      time,
      location,
      organizerName,
      eventBanner,
      createdBy: req.user.id
    });

    await newEvent.save();
    res.status(201).json({ message: "Event created successfully", event: newEvent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("createdBy", "name email");
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("createdBy", "name email");
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (req.file) {
      if (event.eventBanner) {
        const oldPath = path.join(__dirname, "..", event.eventBanner);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      event.eventBanner = `/uploads/${req.file.filename}`;
    }

    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.date = req.body.date || event.date;
    event.time = req.body.time || event.time;
    event.location = req.body.location || event.location;
    event.organizerName = req.body.organizerName || event.organizerName;

    await event.save();
    res.json({ message: "Event updated successfully!", event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (event.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (event.eventBanner) {
      const oldPath = path.join(__dirname, "..", event.eventBanner);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    await event.deleteOne();
    res.json({ message: "Event deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
