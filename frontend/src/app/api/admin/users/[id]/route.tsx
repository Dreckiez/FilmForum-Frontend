import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function PATCH(req: Request, {params}: {params: {id:string}}) {
    const userID = params.id;
    const body = await req.json();

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.admin.updateUser(userID), {
            method: 'PATCH',
            credentials: 'include',
            body: JSON.stringify(body),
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