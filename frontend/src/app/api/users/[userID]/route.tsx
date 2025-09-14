import { NextResponse } from "next/server";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function GET(req: Request, {params} : {params: {userID: string}}) {
    const {userID} = await params;

    try {
        const response = await fetch(API_ENDPOINTS.users.get(userID), {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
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