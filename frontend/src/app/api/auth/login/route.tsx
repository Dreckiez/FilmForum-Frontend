import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: Request) {
    const data = await req.json();

    try {
        const response = await fetch(API_ENDPOINTS.auth.login, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {'Content-Type': 'application/json'},
        });
        
        if (response.status === 200) {
            const text = await response.json();
            const NextRes = NextResponse.json({success: true, message: text}, {status: 200});

            const rawCookies = response.headers.get('set-cookie');
            if (rawCookies) NextRes.headers.append('Set-Cookie', rawCookies);

            return NextRes;
        }
        else if (response.status === 401) {
            const error = await response.json();
            return NextResponse.json({success: false, message: error}, {status: 401});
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