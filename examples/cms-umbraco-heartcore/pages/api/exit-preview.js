export default async function handler(_, res) {
  
  res.setDraftMode({ enable: false });

  
  res.writeHead(307, { Location: "/" });
  res.end();
}
