const cron = require("node-cron");
const { createBackupZip } = require("../services/backup.service");
const { sendBackupMail } = require("../services/email.service");

cron.schedule("59 23 * * *", async () => {
  const zipPath = await createBackupZip();
  await sendBackupMail(zipPath);
  console.log("Daily backup completed");
});
