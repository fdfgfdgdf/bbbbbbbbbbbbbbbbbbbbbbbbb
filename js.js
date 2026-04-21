addEventListener("fetch", event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = new URL(request.url);
  const myDomain = url.hostname;
  const blockedDomain = "https://archive.org/.com";

  // Route the request to the blocked site
  url.hostname = blockedDomain;

  try {
    const response = await fetch(url.toString(), {
      headers: {
        "Referer": `https://${blockedDomain}`,
        "Origin": `https://${blockedDomain}`,
        "User-Agent": request.headers.get("User-Agent")
      }
    });

    // Check if the file is CSS to fix it
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/css")) {
      let cssText = await response.text();
      // Scrapes out the blocked domain name and replaces it with yours
      const fixedCss = cssText.split(blockedDomain).join(myDomain);
      return new Response(fixedCss, { headers: { "content-type": "text/css" } });
    }


