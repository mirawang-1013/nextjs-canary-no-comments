export default function handler(req, res) {
  if (req.query.invalid) {
    
    return res.status(204).json({ hello: 'world' })
  }
  return res.status(204).send()
}
