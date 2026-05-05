import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// Basic safe URL validation
function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

app.get("/proxy", async (req, res) => {
  const target = req.query.url;

  if (!target) {
    return res.status(400).send("Missing url parameter");
  }

  if (!isValidUrl(target)) {
    return res.status(400).send("Invalid URL");
  }

  try {
    const response = await fetch(target);

    // Pass through content type so pages load correctly
    const contentType = response.headers.get("content-type");
    if (contentType) {
      res.set("content-type", contentType);
    }

    const body = await response.text();
    res.send(body);
  } catch (err) {
    res.status(500).send("Error fetching the requested URL");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
