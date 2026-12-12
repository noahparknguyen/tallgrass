// For the pages rendered on the server, since public/_headers only covers static files.
const headers = {
    "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
};

export async function onRequest(_context, next) {
    const response = await next();
    // The development server needs scripts that this policy blocks.
    if (import.meta.env.PROD) {
        for (const [name, value] of Object.entries(headers)) {
            response.headers.set(name, value);
        }
    }
    return response;
}
