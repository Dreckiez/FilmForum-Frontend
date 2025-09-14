import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function PUT(req: Request) {
    const data = await req.json();
    const cookieHeader = req.headers.get('cookie') || '';
    const csrfToken = req.headers.get('x-csrftoken') || '';

    try {
        const response = await fetch(API_ENDPOINTS.auth.changepassword, {
            method: 'PUT',
            body: JSON.stringify(data),
            credentials: 'include',
            headers: {'Content-Type': 'application/json', Cookie: cookieHeader, 'X-CSRFToken': csrfToken},
        });
        
        if (response.status === 200) {
            const res = NextResponse.json({success: true}, {status: 200});
            return res;
        }
        else if (response.status === 400) {
            const error = await response.json();
            return NextResponse.json({success: false, message: error}, {status: 400});
        }
        else {
            const text = await response.json();
            return NextResponse.json({success: false, message: text || 'Unexpected Server Response'}, {status: response.status})
        }
    }
    catch (err) {
        return NextResponse.json({success: false, message: 'Server Offline'}, {status: 500});
    }
}