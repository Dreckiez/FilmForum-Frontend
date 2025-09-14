import { NextResponse, NextRequest } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const userID = searchParams.get("userID");
    const movieID = searchParams.get("movieID");
    const page_size = searchParams.get("page_size");

    const query = new URLSearchParams();

    if (userID) query.append("user", userID);
    if (movieID) query.append("movie", movieID);
    if (page_size) query.append("page_size", page_size);

    
    try {

        const response = await fetch(API_ENDPOINTS.review.search(query.toString()), {
            method: 'GET',
            credentials: "include",
            headers: {'Content-Type': 'application/json',},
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