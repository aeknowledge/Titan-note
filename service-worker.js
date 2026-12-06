
const CACHE_NAME = "titan-note-v5";

const APP_FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./titan-icon.svg"
];


// INSTALL

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(APP_FILES);
        })
    );

    self.skipWaiting();
});


// ACTIVATE

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys
                    .filter(key =>
                        key.startsWith("titan-note-") &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});


// FETCH

self.addEventListener("fetch", event => {

    const request = event.request;

    if (request.method !== "GET") return;

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) return;


    // HTML PAGE: NETWORK FIRST

    if (request.mode === "navigate") {

        event.respondWith(

            fetch(request)
                .then(response => {

                    if (response.ok) {

                        const copy = response.clone();

                        caches.open(CACHE_NAME).then(cache => {
                            cache.put("./index.html", copy);
                        });
                    }

                    return response;
                })
                .catch(async () => {

                    const cached = await caches.match("./index.html");

                    if (cached) return cached;

                    return new Response(
                        "Titan Note is currently unavailable offline.",
                        {
                            status: 503,
                            headers: {
                                "Content-Type": "text/plain"
                            }
                        }
                    );
                })
        );

        return;
    }


    // APP FILES: CACHE FIRST

    event.respondWith(

        caches.match(request).then(cached => {

            if (cached) return cached;

            return fetch(request).then(response => {

                if (response.ok) {

                    const copy = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(request, copy);
                    });
                }

                return response;
            });
        })
    );
});
