const fs = require("fs");
const Image = require("../models/image.mongo");
const { extractPose } = require("../services/python.service");
const { saveKeypoints } = require("../models/keypoints.model");

exports.extractPoseHandler = async (req, res) => {
  try {
    const imagePath = req.file.path;
    const keypoints = await extractPose(imagePath);

    const image = await Image.create({
      imageName: req.file.originalname,
      imageBuffer: fs.readFileSync(imagePath)
    });

    await saveKeypoints(image._id.toString(), keypoints);

    res.json({
      message: "Pose extracted successfully",
      totalKeypoints: keypoints.length,
      keypoints
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
