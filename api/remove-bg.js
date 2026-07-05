export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const API_KEY = process.env.REMOVE_BG_API_KEY;
  try {
    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: { "X-Api-Key": API_KEY },
      body: req,
    });
    if (!response.ok) return res.status(response.status).send('API Error');
    const buffer = await response.arrayBuffer();
    res.setHeader('Content-Type', 'image/png');
    return res.send(Buffer.from(buffer));
  } catch (err) {
    return res.status(500).send('Internal Server Error');
  }
}
