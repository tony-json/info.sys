const beacon = document.createElement("script");
beacon.type = "module";
beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
beacon.dataset.cfBeacon = JSON.stringify({
  token: "7908be973a9942909894d20106993fa4",
});

document.head.append(beacon);
