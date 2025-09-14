import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: NextRequest) {
    const {blogID, value} = await req.json();
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const endpoint = value === 1 ? API_ENDPOINTS.blog.vote.upvote(blogID) : value === -1 ? API_ENDPOINTS.blog.vote.downvote(blogID) : null;

        if (!endpoint) {
            return new Response(
                    JSON.stringify({ error: "Invalid value (must be 1 or -1)" }),
                    { status: 400 }
                );
        }
                
        const response = await fetch(endpoint, {
            method: 'POST',
            credentials: "include",
            headers: {'Content-Type': 'application/json', Cookie: cookieHeader,'X-CSRFToken': csrfToken,},
        });
        
        if (response.status === 200)
            return NextResponse.json({success: true}, {status: 200});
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
        console.log(err)
        return NextResponse.json({success: false, message: 'Server Offline'}, {status: 500});
    }
}