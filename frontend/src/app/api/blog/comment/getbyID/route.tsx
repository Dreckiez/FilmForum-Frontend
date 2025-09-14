import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const commentID = searchParams.get("commentID");

    if (!commentID)
        return NextResponse.json({ success: false, message: "No commentID provided" }, { status: 400 });

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.blog.comment.getbyID(commentID), {
            method: 'GET',
            credentials: "include",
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