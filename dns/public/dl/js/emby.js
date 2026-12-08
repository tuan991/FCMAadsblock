/*
 * @name: Emby Premiere Unlock
 * @author: FCMA (z3rokaze)
 * @homepage: https://unlocklab-7q2m.web.zaka.live
 * @date: 2026-05-09
 */

(function () {
var rawBody = ($response && $response.body) || "";
var objc;
try { objc = JSON.parse(rawBody); } catch (e) {}

if (objc && typeof objc === "object" && !Array.isArray(objc)) {
    objc.cacheExpirationDays = 999;
    objc.message = "Device is valid";
    objc.resultCode = "GOOD";
} else {
    objc = {
        "cacheExpirationDays": 999,
        "message": "Device is valid",
        "resultCode": "GOOD"
    };
}

var out = { body: JSON.stringify(objc) };
try {
  if (typeof $response !== "undefined" && $response && $response.headers) {
    var h = Object.assign({}, $response.headers);
    h["Cache-Control"] = "no-store, no-cache, must-revalidate";
    h["Pragma"] = "no-cache";
    delete h["ETag"];
    delete h["etag"];
    delete h["If-None-Match"];
    delete h["if-none-match"];
    out.headers = h;
  }
} catch (e) {}
$done(out);
})();
