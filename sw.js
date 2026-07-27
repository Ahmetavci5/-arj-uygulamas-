{
  "id": "/?source=pwa",
  "name": "Elektrikli Araç Asistanı",
  "short_name": "EV Asistan",
  "description": "Türkiye tarifelerine göre şarj maliyeti, evde şarj planı, yolculuk planlama, batarya sağlığı ve servis bakım takibi.",
  "lang": "tr",
  "dir": "ltr",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "display_override": ["standalone", "minimal-ui"],
  "orientation": "portrait",
  "background_color": "#0B1220",
  "theme_color": "#0B1220",
  "categories": ["utilities", "travel", "productivity"],
  "icons": [
    { "src": "icons/icon-192.png",     "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png",     "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "shortcuts": [
    { "name": "Şarj penceresi", "short_name": "Ev planı", "url": "./index.html#ev",
      "icons": [{ "src": "icons/icon-192.png", "sizes": "192x192" }] },
    { "name": "Yolculuk planla", "short_name": "Yolculuk", "url": "./index.html#yol",
      "icons": [{ "src": "icons/icon-192.png", "sizes": "192x192" }] }
  ]
}
