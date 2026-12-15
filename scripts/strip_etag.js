let headers = Object.assign({}, $request.headers);

const cacheHeaders = [
  "if-none-match",
  "If-None-Match",
  "if-modified-since",
  "If-Modified-Since",
  "x-revenuecat-etag",
  "X-RevenueCat-ETag",
  "x-firebase-etag",
  "X-Firebase-Etag"
];

for (let h of cacheHeaders) {
  if (headers[h] !== undefined) {
    delete headers[h];
  }
}

$done({ headers: headers });
