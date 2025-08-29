self.addEventListener("install", event => {
    console.log("Service Worker Instalado");
    event.waitUntil(
        caches.open("meuApp-cache").then(cache => {
            return cache.addAll([
                "index.html",
                "css.html",
                "style.css",
                "script.css",
                "html.html",
                "anotacoes.html",
                "projetos.html",
            ]);
        })
    );
});

self.addEventListener("activate", event => {
    console.log("Service Worker ativado!");
});

self.addEventListener("fetch", event => {
    event.responWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});