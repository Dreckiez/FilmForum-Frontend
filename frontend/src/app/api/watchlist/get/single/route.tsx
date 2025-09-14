import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const watchlistID = searchParams.get("watchlistID");
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    if (!watchlistID)
        return NextResponse.json({ success: false, message: "No watchlistID provided" }, { status: 400 });

    try {
        const response = await fetch(API_ENDPOINTS.watchlist.byId(watchlistID), {
            method: 'GET',
            credentials: 'include',
            headers: {'Content-Type': 'application/json', Cookie: cookieHeader},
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
            const error = await response.json();
            return NextResponse.json({success: false, message: error || 'Unexpected Server Response'}, {status: response.status})
        }
    }
    catch (err) {
        return NextResponse.json({success: false, message: 'Server Offline'}, {status: 500});
    }
}