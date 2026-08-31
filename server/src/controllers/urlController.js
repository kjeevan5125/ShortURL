import crypto from "crypto";
import Url from "../models/Url.js";

function makeCode() {
  return crypto.randomBytes(4).toString("base64url");
}

export async function createUrl(req, res) {
  try {
    const { originalUrl } = req.body;
    console.log("Received URL:", JSON.stringify(originalUrl));
    if (
      !originalUrl ||
      !/^https?:\/\/.+/i.test(originalUrl.trim())
    ) {
      return res.status(400).json({ message: "Please enter a valid URL" });
    }

    let shortCode;
    do {
      shortCode = makeCode();
    } while (await Url.exists({ shortCode }));

    const url = await Url.create({
      originalUrl,
      shortCode,
      user: req.userId
    });

    res.status(201).json({
      ...url.toObject(),
      shortUrl: `${process.env.BASE_URL || "http://localhost:5000"}/${shortCode}`
    });
  } catch {
    res.status(500).json({ message: "Could not create short URL" });
  }
}

export async function getMyUrls(req, res) {
  try {
    const urls = await Url.find({ user: req.userId }).sort({ createdAt: -1 });
    const base = process.env.BASE_URL || "http://localhost:5000";
    res.json(urls.map((url) => ({ ...url.toObject(), shortUrl: `${base}/${url.shortCode}` })));
  } catch {
    res.status(500).json({ message: "Could not load URLs" });
  }
}

export async function deleteUrl(req, res) {
  try {
    const deleted = await Url.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!deleted) return res.status(404).json({ message: "URL not found" });
    res.json({ message: "URL deleted" });
  } catch {
    res.status(500).json({ message: "Could not delete URL" });
  }
}

export async function redirectToOriginal(req, res) {
  try {
    const url = await Url.findOneAndUpdate(
      { shortCode: req.params.code },
      { $inc: { clicks: 1 } },
      { new: true }
    );
    if (!url) return res.status(404).send("Short URL not found");
    res.redirect(url.originalUrl);
  } catch {
    res.status(500).send("Redirect failed");
  }
}
