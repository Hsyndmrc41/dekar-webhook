const express = require("express");
const bodyParser = require("body-parser");

const app = express().use(bodyParser.json());

// Verify Token (Meta ile doğrulama için senin belirleyeceğin gizli kelime)
const VERIFY_TOKEN = "dekar2025"; 

// GET: Webhook Verification
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("Webhook verified!");
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
});

// POST: Webhook Messages
app.post("/webhook", (req, res) => {
  const body = req.body;

  if (body.object) {
    console.log("Incoming webhook:", JSON.stringify(body, null, 2));
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

app.listen(3000, () => console.log("Webhook server is listening on port 3000"));
