export default async function preview(req, res) {
  
  
  if (req.query.secret === undefined || null) {
    return res.status(401).json({ message: "No token provided" });
  }

  if (req.query.secret !== process.env.ENTERSPEED_PREVIEW_SECRET) {
    return res.status(401).json({ message: "Invalid token" });
  }

  res.setDraftMode({ enable: true });

  res.redirect("/");
}
