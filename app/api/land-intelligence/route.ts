import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type OverpassElement = { type: string; tags?: Record<string, string> };

const requestTimes = new Map<string, number[]>();
const geocodeCache = new Map<string, { display_name?: string }>();
let lastGeocodeRequest = 0;

function limited(key: string) {
  const now = Date.now();
  const recent = (requestTimes.get(key) ?? []).filter((time) => now - time < 60_000);
  if (recent.length >= 8) return true;
  recent.push(now);
  requestTimes.set(key, recent);
  return false;
}

async function fetchMapData(query: string) {
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
  ];
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "ARCH.WORLD-Land-Intelligence/1.0 (https://arch-world.onrender.com)",
          Accept: "application/json",
        },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(15_000),
        cache: "no-store",
      });
      if (response.ok) {
        const data = await response.json() as { elements?: OverpassElement[] };
        return { elements: data.elements ?? [], provider: endpoint, available: true };
      }
    } catch {
      // Try the next public Overpass instance.
    }
  }
  return { elements: [] as OverpassElement[], provider: "OpenStreetMap Overpass (public instances)", available: false };
}

async function fetchAddress(lat: number, lon: number) {
  const key = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  const cached = geocodeCache.get(key);
  if (cached) return { address: cached, available: true, cached: true };

  const wait = Math.max(0, 1100 - (Date.now() - lastGeocodeRequest));
  if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
  lastGeocodeRequest = Date.now();

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`,
      {
        headers: {
          "User-Agent": "ARCH.WORLD-Land-Intelligence/1.0 (https://arch-world.onrender.com)",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      },
    );
    if (!response.ok) return { address: null, available: false, cached: false };
    const address = await response.json() as { display_name?: string };
    geocodeCache.set(key, address);
    if (geocodeCache.size > 500) geocodeCache.delete(geocodeCache.keys().next().value!);
    return { address, available: true, cached: false };
  } catch {
    return { address: null, available: false, cached: false };
  }
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "unknown";
  const clientKey = forwarded.split(",")[0].trim();
  if (limited(clientKey)) {
    return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });
  }

  try {
    const body = await request.json();
    const lat = Number(body.lat);
    const lon = Number(body.lon);
    const radius = Math.min(1000, Math.max(250, Number(body.radius) || 500));

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return NextResponse.json({ error: "INVALID_COORDINATES" }, { status: 400 });
    }

    const query = `[out:json][timeout:20];(way(around:${radius},${lat},${lon})[highway];way(around:${radius},${lat},${lon})[building];node(around:${radius},${lat},${lon})[amenity];way(around:${radius},${lat},${lon})[leisure];way(around:${radius},${lat},${lon})[natural];way(around:${radius},${lat},${lon})[waterway];);out tags center;`;

    const [mapResult, geocodeResult] = await Promise.all([
      fetchMapData(query),
      fetchAddress(lat, lon),
    ]);

    const count = (predicate: (tags: Record<string, string>) => boolean) =>
      mapResult.elements.filter((element) => predicate(element.tags ?? {})).length;

    const mapAvailable = mapResult.available;
    const geocodeAvailable = geocodeResult.available;

    return NextResponse.json({
      analysisStatus: mapAvailable ? "complete" : "partial",
      location: geocodeResult.address?.display_name ?? `${lat.toFixed(5)}, ${lon.toFixed(5)}`,
      coordinates: { lat, lon },
      radiusMeters: radius,
      source: "OpenStreetMap contributors",
      sources: {
        openStreetMap: { status: mapAvailable ? "available" : "unavailable", provider: mapResult.provider },
        geocoding: { status: geocodeAvailable ? "available" : "unavailable", provider: "Nominatim" },
      },
      analyzedAt: new Date().toISOString(),
      indicators: {
        roads: mapAvailable ? count((tags) => Boolean(tags.highway)) : null,
        buildings: mapAvailable ? count((tags) => Boolean(tags.building)) : null,
        amenities: mapAvailable ? count((tags) => Boolean(tags.amenity)) : null,
        greenSpaces: mapAvailable ? count((tags) => Boolean(tags.leisure || tags.natural === "wood" || tags.landuse === "grass" || tags.landuse === "forest")) : null,
        waterFeatures: mapAvailable ? count((tags) => Boolean(tags.waterway || tags.natural === "water")) : null,
      },
      limitations: [
        "OpenStreetMap counts are indicative map-object counts, not a legal parcel survey.",
        "Zoning, ownership, buildable area, setbacks, FAR, height limits and title restrictions are not verified.",
        "Missing map objects do not prove that roads, buildings or facilities do not exist.",
      ],
    });
  } catch {
    return NextResponse.json({ error: "ANALYSIS_FAILED" }, { status: 500 });
  }
}
