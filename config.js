
(function () {
    var K = "ox_api";
    var u = "";

    try {
        var hash = location.hash || "";

        try {
            hash = decodeURIComponent(hash);
        } catch (e) {}

        var m = hash.match(
            /api=(https:\/\/[a-z0-9-]+\.trycloudflare\.com)/i
        );

        if (m) {
            u = m[1];
            localStorage.setItem(K, u);
            history.replaceState(
                null,
                "",
                location.pathname + location.search
            );
        } else {
            u = localStorage.getItem(K) || "";
        }
    } catch (e) {}

    window.CFG = { API: u };
})();
