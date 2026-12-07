export default async function handler(req, res) {
  const { number, server } = req.query;

  if (!number) {
    return res.status(400).json({ error: "Number is required" });
  }

  const SERVERS = {
    "1": process.env.SERVER1_URL,
    "2": process.env.SERVER2_URL,
    "3": process.env.SERVER3_URL,
    server1: process.env.SERVER1_URL,
    server2: process.env.SERVER2_URL,
    server3: process.env.SERVER3_URL,
  };

  const targetServer = (SERVERS[server] || SERVERS["1"] || "").replace(/\/+$/, "");

  if (!targetServer) {
    return res.status(500).json({ error: "Server URL is not configured in Vercel" });
  }

  try {
    const response = await fetch(`${targetServer}/code?number=${encodeURIComponent(number)}`);
    const text = await response.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return res.status(response.status || 500).json({
        error: text.slice(0, 100) || "Backend returned non-JSON response",
      });
    }

    if (!response.ok || !data.code) {
      return res.status(response.status || 500).json({
        error: data.error || "Backend failed to return code",
      });
    }

    return res.status(200).json({ code: data.code });
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Unable to reach bot server",
    });
  }
}
