import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";
import { act } from "react";

export async function POST(req: Request) {
    const {reviewID, action, reason} = await req.json();

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.admin.decidependingReview(reviewID), {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({action, reason}),
            headers: { "Content-Type": "application/json", Cookie: cookieHeader, 'X-CSRFToken': csrfToken},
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