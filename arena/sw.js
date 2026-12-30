/* Trennt arena/ vom Offline-Speicher des Spiels eine Ebene höher. Speichert selbst nichts */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
