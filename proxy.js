export default async function handler(req, res) {
    const { url } = req.query;
    if (!url) return res.status(400).send('URL missing.');

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
                'Referer': 'https://www.google.com/',
                'Origin': 'https://www.google.com'
            }
        });

        const data = await response.text();
        res.setHeader('Content-Type', 'text/html');
        res.setHeader('Access-Control-Allow-Origin', '*'); // CORS fix
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send('Bypass Error: ' + error.message);
    }
}
