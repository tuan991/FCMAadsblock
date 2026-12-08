/*
 * @name: OldRoll Camera VIP Unlock (Shadowrocket)
 * @author: FCMA (z3rokaze)
 * @homepage: https://unlocklab-7q2m.web.zaka.live
 * @date: 2026-07-25
 */

(function () {
var rawBody = ($response && $response.body) || "";
var obj;
try { obj = JSON.parse(rawBody); } catch (e) {}

if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    $done({});
} else {
    obj.result = Object.assign({}, obj.result || {}, {
        "is_vip": true,
        "vip_type": "forever",
        "expire_time": 32662137600000
    });
    var out = { body: JSON.stringify(obj) };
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
}
})();
