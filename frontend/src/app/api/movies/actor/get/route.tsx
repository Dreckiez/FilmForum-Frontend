import { NextResponse, NextRequest } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const actorID = searchParams.get("actorID");

    if (!actorID)
        return NextResponse.json({ success: false, message: "No actorID provided" }, { status: 400 });

    try {
        const response = await fetch(API_ENDPOINTS.movies.actor.get(actorID), {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
        });
        
        if (response.status === 200) {
            const text = await response.json();
            return NextResponse.json({success: true, message: text}, {status: 200});
        }
        else if (response.status === 400) {
            const error = await response.json();
            return NextResponse.json({success: false, message: error}, {status: 400});
        }
        else {
            console.log(`Status Unknown - ${response.status}`)
            const text = await response.json();
            return NextResponse.json({success: false, message: text || 'Unexpected Server Response'}, {status: response.status})
        }
    }
    catch (err) {
        return NextResponse.json({success: false, message: 'Server Offline'}, {status: 500});
    }
}