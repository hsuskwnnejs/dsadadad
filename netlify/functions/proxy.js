exports.handler = async (event) => {
  const url = (event.queryStringParameters && event.queryStringParameters.url) || "";
  if (!url) return { statusCode: 400, body: "Missing url" };
  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36",
        "Referer": "https://www.google.com/",
        "Accept": "*/*"
      }
    });
    const arrBuf = await r.arrayBuffer();
    const buf = Buffer.from(arrBuf);
    return {
      statusCode: r.status,
      headers: {
        "Content-Type": r.headers.get("content-type") || "application/octet-stream",
        "Cache-Control": "public, max-age=3600"
      },
      body: buf.toString("base64"),
      isBase64Encoded: true
    };
  } catch (err) {
    return { statusCode: 502, body: "Proxy failed: " + err.message };
  }
};