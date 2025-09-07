export default async (req, res) => {
  console.log(req.url, 'query', req.query)
  res.json({
    url: req.url,
    query: req.query,
    
    example: await fetch('https://example.vercel.sh').then((res) => res.text()),
  })
}
