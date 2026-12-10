const fetch = require("node-fetch");

function keepAlive() {
  if (process.env.NODE_ENV !== "production") {
    return;
  }

  const url = process.env.BACKEND_URL;

  if (!url) {
    console.error("❌ BACKEND_URL is not defined in .env");
    return;
  }

  setInterval(async () => {
    try {
      const res = await fetch(`${url}/ping`);
      console.log("✅ KeepAlive ping status:", res.status);
    } catch (err) {
      console.error("❌ Ping failed:", err.message);
    }
  }, 12 * 60 * 1000); // every 12 minutes
}

module.exports = keepAlive;
