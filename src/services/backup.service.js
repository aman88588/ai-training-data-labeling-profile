const fs = require("fs");
const archiver = require("archiver");

exports.createBackupZip = async () => {
  const date = new Date().toISOString().split("T")[0];
  const zipPath = `backups/${date}-backup.zip`;

  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip");

  archive.pipe(output);
  archive.directory("sample_dumps/", false);
  await archive.finalize();

  return zipPath;
};
