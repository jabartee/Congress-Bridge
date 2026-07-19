export default async function handler(req, res) {
  const { bioguideId } = req.query;

  if (!bioguideId) {
    return res.status(400).json({ error: 'bioguideId is required' });
  }

  const apiKey = process.env.CONGRESS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured on bridge' });
  }

  const targetUrl = `https://api.congress.gov/v3/member/${bioguideId}/sponsored-legislation?api_key=${apiKey}&format=json`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'OurSeat-Bridge/1.0'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: `Congress API returned ${response.status}` });
    }

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    console.error('Bridge Fetch Error:', error);
    return res.status(500).json({ error: 'Failed to route to Congress.gov' });
  }
}
