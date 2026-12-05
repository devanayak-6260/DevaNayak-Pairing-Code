export default async function handler(req, res) {
  const { number, server } = req.query;

  if (!number) {
    return res.status(400).json({ error: "Number is required" });
  }

  // Apne actual 24/7 bot backend servers ke URLs yahan dalein
  const SERVERS = {
    server1: process.env.SERVER1_URL || "https://your-bot-server1.example.com",
    server2: process.env.SERVER2_URL || "https://your-bot-server2.example.com",
  };

  const targetServer = SERVERS[server] || SERVERS.server1;

  try {
    // Backend server ke pairing route par request bhejein
    const response = await fetch(`${targetServer}/code?number=${encodeURIComponent(number)}`);
    const data = await response.json();

    if (!response.ok || !data.code) {
      return res.status(500).json({ error: data.error || "Backend failed to return code" });
    }

    return res.status(200).json({ code: data.code });
  } catch (error) {
    return res.status(500).json({ error: "Unable to reach bot server" });
  }
}
