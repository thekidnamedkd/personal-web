// Sends www.kevin-davis.com to the bare domain and old CV PDF links to the current ones;
// every other request is the static site.
const MOVED: Record<string, string> = {
  "/cv-plain.pdf": "/cv/plain.pdf",
  "/cv-visual.pdf": "/cv/visual.pdf",
};

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    const moved = MOVED[url.pathname];
    if (moved) {
      return Response.redirect(new URL(moved, url).toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
