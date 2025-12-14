const { execFile } = require("child_process");

exports.extractPose = (imagePath) => {
  return new Promise((resolve, reject) => {
    execFile("python3", ["python/pose_extractor.py", imagePath], (err, stdout) => {
      if (err) return reject(err);
      resolve(JSON.parse(stdout));
    });
  });
};
