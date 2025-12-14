const express = require("express");
const upload = require("../services/upload");
const { extractPoseHandler } = require("../controllers/pose.controller");

const router = express.Router();

router.post("/extract-pose", upload.single("image"), extractPoseHandler);

module.exports = router;
