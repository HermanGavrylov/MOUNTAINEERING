import { gpx } from "@tmcw/togeojson";
import { Map, setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

setWorkerUrl(workerUrl);

const map = new Map({
  container: "map", // container id
  style: "https://tiles.openfreemap.org/styles/liberty", // style URL
  center: [19.849942, 49.288683], // starting position [lng, lat]
  zoom: 18, // starting zoom
  maplibreLogo: false,
});

map.on("load", async () => {
  const responce = await fetch("/test.gpx");
  const text = await responce.text();
  const xml = new DOMParser().parseFromString(text, "text/xml");
  const route = gpx(xml);

  map.addSource("route", {
    type: "geojson",
    data: route,
  });

  map.addLayer({
    id: "route-line",
    type: "line",
    source: "route",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#e4572e",
      "line-width": 4,
    },
  });
});
