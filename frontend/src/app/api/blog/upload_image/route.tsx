import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";
import { API_ENDPOINTS } from "@/utils/apiRoutes";

export async function POST(req: NextRequest) {
    const formData = await req.formData();

    const blogID = formData.get("blog") as string;

    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const csrfToken = cookieStore.get('csrftoken')?.value || '';

    try {
        const response = await fetch(API_ENDPOINTS.blog.upload_image(blogID), {
            method: 'POST',
            credentials: "include",
            body: formData,
            headers: { Cookie: cookieHeader,'X-CSRFToken': csrfToken,},
        });
        
        if (response.status === 201) {
            const text = await response.json();
            return NextResponse.json({success: true, message: text}, {status: 201});
        }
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