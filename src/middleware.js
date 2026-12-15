// For the pages rendered on the server, since public/_headers only covers static files.
const headers = {
    "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
};

export async function onRequest(context, next) {
    // A control character in an edited address, such as %00, would be copied into the page as invalid HTML.
    const { pathname, search } = context.url;
    const clean = search.replace(/%(?:[01][0-9a-f]|7f)/gi, "");
    const response =
        clean === search ? await next() : context.redirect(pathname + clean);
    // The development server needs scripts that this policy blocks.
    if (import.meta.env.PROD) {
        for (const [name, value] of Object.entries(headers)) {
            response.headers.set(name, value);
        }
    }
    return response;
}
