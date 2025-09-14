import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: NextRequest) {
    const {movieID, rating_value, title, content} = await req.json();
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.review.add(movieID), {
            method: 'POST',
            credentials: "include",
            body: JSON.stringify({rating_value, title, content}),
            headers: {'Content-Type': 'application/json', Cookie: cookieHeader,'X-CSRFToken': csrfToken,},
        });
        
        if (response.status === 201)
            return NextResponse.json({success: true}, {status: 201});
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