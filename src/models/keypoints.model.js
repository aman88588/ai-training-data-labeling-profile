const pool = require("../db/sql");

exports.saveKeypoints = async (imageId, keypoints) => {
  const query = `
    INSERT INTO pose_keypoints (image_id, keypoints)
    VALUES ($1, $2) RETURNING *;
  `;
  const values = [imageId, keypoints];
  const res = await pool.query(query, values);
  return res.rows[0];
};
