import { NextResponse } from 'next/server';

export async function GET() {
    // const url = "https://webapi.bps.go.id/v1/api/list/model/data/lang/ind/domain/3372/var/617/th/124/key/d21436a0135b369b85f488ccc35221e2/";
    const baseUrl = process.env.BPS_API_BASE_URL;
    const apiKey = process.env.BPS_API_KEY;

    if (!baseUrl || !apiKey) {
        return NextResponse.json({ error: "API Configuration missing" }, { status: 500 });
    }

    const url = `${baseUrl}/key/${apiKey}/`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (!res.ok) {
            throw new Error(`BPS API error: ${res.status} ${res.statusText}`);
        }
        const json = await res.json();

        if (json.status !== "OK") {
            return NextResponse.json({ error: "BPS API returned non-OK status" }, { status: 500 });
        }

        const vervar = json.vervar || []; // Regions (Kelurahan)
        const turvar = json.turvar || []; // Variables (Blood Types)
        const datacontent = json.datacontent || {};

        // 1. Identify distinct Region Codes from datacontent keys
        // Key format seems to be: [RegionCode (5 chars)][TurvarCode (3 chars)][1240 (4 chars)]
        // Example: 10617 919 1240
        // We strictly use the Turvar codes to split the key.

        const regionMap: Record<string, any> = {};

        // Helper to find clean label
        const cleanLabel = (label: string) => label.replace(/^\d+\.\s+/, "");

        // We assume the sorted unique region codes map 1-to-1 to vervar in order.
        // Let's first collect all data grouped by inferred region id.

        // Attempt to extract Region ID by stripping known suffixes
        // We know Turvar codes are like 919, 920...
        // And year suffix is 1240.
        // Wait, the key format might be flexible. 
        // Let's iterate through all keys and try to match against known Turvar IDs.

        Object.keys(datacontent).forEach(key => {
            // Find which turvar ID is inside this key
            const turvarItem = turvar.find((t: any) => key.includes(t.val.toString() + "1240"));
            if (!turvarItem) return;

            // Extract Region ID part
            // key = RegionID + TurvarID + "1240"
            const suffix = turvarItem.val.toString() + "1240";
            const regionId = key.replace(suffix, "");

            if (!regionMap[regionId]) {
                regionMap[regionId] = {
                    name: "", // To be filled
                    blood_type: {}
                };
            }

            const value = datacontent[key];
            // Map Turvar label to simple key (A, B, AB, O)
            let typeKey = turvarItem.label.replace("Golongan Darah ", "");
            // Simplify "A+" -> "A", assuming we just want the aggregate or keep detailed.
            // User asked for "Golongan Darah", usually A, B, AB, O.
            // The API returns A, B, AB, O AND A+, A- etc.
            // Let's keep the raw label or simplify. The API returns A, B, AB, O separately from A+, A-. 
            // Example: 919 is "Golongan Darah A".
            // Let's stick to the label for now.

            regionMap[regionId].blood_type[typeKey] = value;
        });

        // Match extracted Region IDs to Vervar Labels
        const sortedRegionIds = Object.keys(regionMap).sort();

        // Assuming vervar order matches sortedRegionIds
        sortedRegionIds.forEach((id, index) => {
            if (vervar[index]) {
                regionMap[id].name = cleanLabel(vervar[index].label);
            } else {
                regionMap[id].name = `Unknown Region ${id}`;
            }
        });

        // Calculate total population for each region
        const features = Object.values(regionMap).map((region: any) => {
            const total = Object.values(region.blood_type).reduce((acc: number, curr: any) => acc + (typeof curr === 'number' ? curr : 0), 0);
            return {
                name: region.name,
                population: total, // Approximate total based on blood data
                blood_type: region.blood_type
            };
        });

        return NextResponse.json({
            type: "FeatureCollection BPS Data",
            data: features
        });

    } catch (error: any) {
        console.error("BPS Proxy Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
