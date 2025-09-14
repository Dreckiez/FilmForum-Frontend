import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const movieID = searchParams.get("movieID");

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    if (!movieID)
        return NextResponse.json({ success: false, message: "No movieID provided" }, { status: 400 });

    try {
        const response = await fetch(API_ENDPOINTS.movies.byId(movieID), {
            method: 'GET',
            headers: {'Content-Type': 'application/json', Cookie: cookieHeader,'X-CSRFToken': csrfToken},
        });
        
        if (response.status === 200){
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