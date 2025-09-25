const express = require("express");
const bodyParser = require("body-parser");

const app = express().use(bodyParser.json());

// Verify Token – Meta Webhook doğrulaması için
const VERIFY_TOKEN = "dekar0705";

// GET: Webhook Verification
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("Webhook verified!");
      return res.status(200).send(challenge);
    }
    return res.sendStatus(403);
  }
  return res.sendStatus(400);
});

// POST: Webhook Messages
app.post("/webhook", (req, res) => {
  const body = req.body;
  if (body.object) {
    console.log("Incoming webhook:", JSON.stringify(body, null, 2));
    return res.sendStatus(200);
  }
  return res.sendStatus(404);
});

// 🔴 ÖNEMLİ: Render için PORT’u env’den oku
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Webhook server listening on ${PORT}`));
