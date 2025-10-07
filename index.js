import "dotenv/config";
import express from "express";
import cron from "node-cron";
import emailTemplate from "./emailTemplate/email.js";
import courseData from "./data/course.js";
import email from "./data/email.js";
import transporter from "./config/nodemailer.js";
import path from "path";
import { fileURLToPath } from "url";
const app = express();

app.use(express.json());
let courseIndex = 0;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
cron.schedule("*30 * * * *", async () => {
  try {
    if (courseIndex < courseData.length) {
      const htmlTemplate = emailTemplate(courseData[courseIndex]);
      email.map(async (e) => {
        await transporter.sendMail({
          from: process.env.SENDER_EMAIL,
          to: e,
          subject: `New Course Update-Review it`,
          html: htmlTemplate,
          attachments: [
            {
              filename: "course.png",
              path: path.join(__dirname, courseData[courseIndex].imgUrl),
              cid: "courseImg",
            },
          ],
        });
        console.log("email send successfully");
      });
      courseIndex++;
    } else {
      courseIndex = 0;
    }
  } catch (error) {
    console.log(error.message);
  }
});
app.use("/", (req, res) => {
  res.send("api is working");
});

app.listen("4000", () => console.log("server is running"));
