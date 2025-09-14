import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: Request) {
    const data = await req.json();

    try {
        const response = await fetch(API_ENDPOINTS.auth.register, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {'Content-Type': 'application/json'},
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