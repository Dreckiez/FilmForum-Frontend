import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function DELETE(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const watchlistID = searchParams.get("watchlistID");

    if (!watchlistID) {
        return NextResponse.json({ success: false, message: "Missing ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.watchlist.removeWL(watchlistID), {
            method: 'DELETE',
            headers: {Cookie: cookieHeader,'X-CSRFToken': csrfToken},
        });
        
        if (response.status === 204){
            return new Response(null, { status: 204 });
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