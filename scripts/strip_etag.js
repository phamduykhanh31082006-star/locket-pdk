let headers = Object.assign({}, $request.headers);
delete headers["If-None-Match"];
delete headers["if-none-match"];
delete headers["If-Modified-Since"];
delete headers["if-modified-since"];

let url = $request.url || "";
if (url.includes("firebaseremoteconfig.googleapis.com") && $request.body) {
  try {
    let reqBody = JSON.parse($request.body);
    delete reqBody.lastKnownVersionNumber;
    delete reqBody.fetchedConfigAgeSeconds;
    $done({ headers: headers, body: JSON.stringify(reqBody) });
  } catch (e) {
    $done({ headers: headers });
  }
} else {
  $done({ headers: headers });
}
