CREATE TABLE pose_keypoints (
  id SERIAL PRIMARY KEY,
  image_id VARCHAR(255),
  keypoints JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
