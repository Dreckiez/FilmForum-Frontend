import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: Request) {
    const cookieHeader = req.headers.get('cookie') || '';
    const csrfToken = cookieHeader.split(';').map(c => c.trim()).find(c => c.startsWith('csrftoken='))?.split('=')[1] || '';

    try {
        const response = await fetch(API_ENDPOINTS.auth.logout, {
            method: 'POST',
            credentials: 'include',
            headers: {
                Cookie: cookieHeader,
                'X-CSRFToken': csrfToken,
            },
        });
        
        if (response.status === 200) {
            const res = NextResponse.json({success: true}, {status: 200});
            res.cookies.set('sessionid', '', {maxAge: 0, path: '/',});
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