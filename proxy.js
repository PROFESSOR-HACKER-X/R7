export default async function handler(req, res) {
    const { url } = req.query;

    if (!url) {
        return res.status(400).send('URL missing. Use /api/proxy?url=https://site.com');
    }

    try {
        const response = await fetch(url, {
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        const data = await response.text();
        
        // Content-Type set karna zaroori hai taake video/site sahi dikhayi de
        res.setHeader('Content-Type', 'text/html');
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send('Error: ' + error.message);
    }
}
