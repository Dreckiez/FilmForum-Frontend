"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "@/context/NotificationContext";
import { useUser } from "@/context/UserContext";
import ImageCropper from "@/components/ImageCropper";
import styles from "@/styles/EditProfile.module.css"
import ProtectedRoute from "@/components/ProtectedRoute";

interface UserProfile {
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    avt: string | File;
    gender: 'male' | 'female' | 'other' | '';
    biography: string;
}

type UserProfileKey = keyof UserProfile
type UserProfileValue = string | File

function getCookie(name: string) {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        let [k, v] = cookie.trim().split('=');
        if (k === name) return decodeURIComponent(v);
    }
    return null;
}

export default function ChangeProfile(){
    const [formData, setFormData] = useState<UserProfile>({
        username: '',
        email: '',
        first_name: '',
        last_name: '',
        avt: '',
        gender: '',
        biography: ''
    });

    const { user, fetchUserProfile, setUser } = useUser(); 
    const csrfToken = getCookie('csrftoken');

    const [changes, setChanges] = useState<Partial<UserProfile>>({});
    const [error, setError] = useState<{[key: string]: string[]}>({});
    const router = useRouter();

    const avatarRef = useRef<HTMLInputElement>(null);
    const [avatar, setAvatar] = useState<string>("");
    const [previewavatar, setPreviewAvatar] = useState<string>("");
    const [imgcropper, setImgCropper] = useState(false);


    const [old_password, setOldPassword] = useState('');
    const [new_password, setNewPassword] = useState('');
    const [new_password2, setNew2Password] = useState('');

    const { addNotification, updateNotification } = useNotification();

    useEffect(() => {
        if (user) {
            setFormData({
                username: user.username,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name,
                avt: user.avatar,
                gender: user.gender === "male" ? "male" : user.gender === "female" ? "female" : "other",
                biography: user.biography,
            })
            setPreviewAvatar(user.avatar);
        }

    }, [user]);


    const handleInputChange = (field: UserProfileKey, value: UserProfileValue) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        
        if (field === 'avt') {
            // For files, always track as changed if a file is selected
            if (value instanceof File) {
                setChanges(prev => ({ ...prev, [field]: value }))
                setPreviewAvatar(URL.createObjectURL(value));
                setAvatar(URL.createObjectURL(value));
                setImgCropper(true);
            } else {
                // Remove from changes if no file selected
                setChanges(prev => {
                    const newChanges = { ...prev }
                    delete newChanges[field]
                    return newChanges
                })
            }
        }
        else {
            // Track what changed
            if (value !== formData[field]) {
                setChanges(prev => ({ ...prev, [field]: value }))
            } else {
            // Remove from changes if reverted to original
                setChanges(prev => {
                    const newChanges = { ...prev }
                    delete newChanges[field]
                    return newChanges
                })
            }
        }
        
    }

    async function handleChangeProfile(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError({});

        const formData = new FormData();
        const noti = addNotification("Updating", "loading");

        Object.entries(changes).forEach(([key, value]) => {
            if (key === 'avt' && value instanceof File)
                formData.append('avt', value);
            else
                formData.append(key, String(value));
        })

        const res = await fetch('/api/users/changeprofile', {
            method: 'PATCH',
            body: formData,
            credentials: "include",
        });

        const data = await res.json();

        if (data.success) {
            // alert(`Update Succesful`);
            updateNotification(noti, {message: "Update Succesfully", type: "success"});
            fetchUserProfile();

            setTimeout(() => {
                router.push(`/profile/${user?.id}`);
            }, 500)
        }
        else {
            if(res.status === 400) {
                setError(data.message || {});
            }
            else {
                // alert(`${res.status} - ${data.message || 'Unknown error'}`);
                updateNotification(noti, {message: `${res.status} - ${data.message.detail || 'Unknown error'}`, type: "error"});
            }
        }
    }

    async function handleChangePass(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const res = await fetch('/api/auth/changepass', {
            method: 'PUT',
            credentials: 'include',
            body: JSON.stringify({ old_password, new_password, new_password2}),
            headers: csrfToken ? {
                "X-CSRFToken": csrfToken
            } : undefined,
        });

        const data = await res.json();

        if (data.success) {
            // alert('Change Password Success')
            addNotification("Change Password Success", "success");

            setTimeout(() => {
                setUser(null);
            }, 500)
        }
        else {
            // alert(data.message || 'Change Password failed');
            addNotification(`${data.message.detail || 'Change Password failed'}`, "error");
        }
    }

    return (
        <>
            <ProtectedRoute>
                <div className={`${styles.BGIMG} relative w-screen h-screen  flex justify-center`}>
                    <div className={`w-[79rem] h-fit flex flex-col gap-[1rem] pt-[5rem] pb-[10rem]`}>
                        <div className="flex gap-1 items-center">
                            <p className="font-inter_bold text-[20px]">Personal</p>
                            <svg width="0.9375rem" height="1rem" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.5 8C6.46875 8 5.58594 7.63281 4.85156 6.89844C4.11719 6.16406 3.75 5.28125 3.75 4.25C3.75 3.21875 4.11719 2.33594 4.85156 1.60156C5.58594 0.867188 6.46875 0.5 7.5 0.5C8.53125 0.5 9.41406 0.867188 10.1484 1.60156C10.8828 2.33594 11.25 3.21875 11.25 4.25C11.25 5.28125 10.8828 6.16406 10.1484 6.89844C9.41406 7.63281 8.53125 8 7.5 8ZM0 15.5V12.875C0 12.3438 0.136875 11.8556 0.410625 11.4106C0.684375 10.9656 1.0475 10.6256 1.5 10.3906C2.46875 9.90625 3.45312 9.54312 4.45312 9.30125C5.45312 9.05937 6.46875 8.93812 7.5 8.9375C8.53125 8.93688 9.54687 9.05812 10.5469 9.30125C11.5469 9.54437 12.5312 9.9075 13.5 10.3906C13.9531 10.625 14.3166 10.965 14.5903 11.4106C14.8641 11.8562 15.0006 12.3444 15 12.875V15.5H0Z" fill="white"/>
                            </svg>
                        </div>
                        <div className="w-full h-[.1rem] bg-white"></div>

                        <form onSubmit={handleChangeProfile}>
                            <div className="flex justify-between mb-[2rem]">
                                <div className="flex flex-col gap-[1.5rem]">
                                    <div className="flex gap-[2rem]">
                                        <div className="flex flex-col">
                                            <p className="font-inter mb-[.3rem]">Username</p>
                                            <input onChange={(e) => handleInputChange('username', e.target.value)} value={formData.username || ''} type="text" className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[23rem] h-[2.5rem]" style={{border: `0.07rem solid #a2a2a2`}} placeholder="Account name"></input>
                                        </div>

                                        <div className="flex flex-col">
                                            <p className="font-inter mb-[.3rem]">Gender</p>
                                            <select id="gender" className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[10rem] h-[2.5rem]" style={{border: `0.07rem solid #a2a2a2`}} value={formData.gender || ''} onChange={(e) => handleInputChange('gender', e.target.value as UserProfile['gender'])}>
                                                <option value="">Select Gender</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex gap-[2rem]">
                                        <div className="flex flex-col">
                                            <p className="font-inter mb-[.3rem]">First name</p>
                                            <input onChange={(e) => handleInputChange('first_name', e.target.value)} value={formData.first_name || ''} type="text" className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[16.5rem] h-[2.5rem]" style={{border: `0.07rem solid #a2a2a2`}} placeholder="First name"></input>
                                        </div>

                                        <div className="flex flex-col">
                                            <p className="font-inter mb-[.3rem]">Last name</p>
                                            <input onChange={(e) => handleInputChange('last_name', e.target.value)} value={formData.last_name || ''} type="text" className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[16.5rem] h-[2.5rem]" style={{border: `0.07rem solid #a2a2a2`}} placeholder="Last name"></input>
                                        </div>
                                    </div>

                                    <div className="flex flex-col">
                                        <p className="font-inter mb-[.3rem]">Biography</p>
                                        <textarea onChange={(e) => handleInputChange('biography', e.target.value)} value={formData.biography || ''} className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] py-[0.2rem] h-[10rem]" style={{border: `0.07rem solid #a2a2a2`}} placeholder="Biography"></textarea>
                                    </div>

                                    <div className="flex flex-col">
                                        <p className="font-inter mb-[.3rem]">Email</p>
                                        <input onChange={(e) => handleInputChange('email', e.target.value)} value={formData.email || ''} type="email" className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] py-[0.2rem]" style={{border: `0.07rem solid #a2a2a2`}} placeholder="you@example.com"></input>
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <div className="flex justify-between pb-[.2rem]">
                                        <p className="font-inter mb-[.3rem]">Avatar</p>
                                        {avatar && (
                                            <button type="button" onClick={() => setImgCropper(true)} className="w-fit p-[0_1rem] h-[1.75rem] bg-[#40494e] rounded-[.3rem] text-[#d2d2d2] hover:brightness-[80%] cursor-pointer">Edit Avatar</button>
                                        )}
                                    </div>
                                        <input onChange={(e) => e.target.files?.[0] && handleInputChange('avt', e.target.files[0])} ref={avatarRef} type="file" id="myFile" name="filename" accept="image/*" hidden></input>
                                        <label className="flex flex-col items-center">
                                            {previewavatar ? (
                                                <div className="w-[36rem] h-[22rem] rounded-[.6rem] bg-cover bg-center flex justify-center items-center" style={{border: `0.1rem solid #727272`, background: `linear-gradient(to right, #000000BB, #000000BB), url('/images/Grid thing.png')`}}>
                                                    <img className="h-full w-auto object-contain rounded-full" src={previewavatar} alt="Avatar Preview" />
                                                </div>
                                            ) : (
                                                <div className="w-[36rem] h-[22rem] rounded-[.6rem] bg-cover bg-center" style={{border: `0.1rem solid #727272`, background: `linear-gradient(to right, #000000BB, #000000BB), url('/images/Grid thing.png')`}}></div>
                                            )}
                                        </label>
                                    <div className="flex justify-center">
                                        <button type="button" onClick={() => avatarRef.current?.click()} className="mt-[1rem] h-[2rem] w-fit p-[0_1rem] bg-[#40494e] rounded-[.3rem] text-[#d2d2d2] hover:brightness-[80%] cursor-pointer">
                                            Select new avatar
                                        </button>
                                    </div>

                                    {imgcropper && (
                                        <ImageCropper imageSrc={avatar} type="avatar" setPreview={setPreviewAvatar} setModal={setImgCropper} setFile={((file) => {
                                            setFormData(prev => ({ ...prev, avt: file }));
                                            setChanges(prev => ({ ...prev, avt: file }));
                                        })}></ImageCropper>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center justify-center flex-row-reverse gap-[1rem]">
                                <button onClick={() => {
                                    if (Object.keys(changes).length > 0)
                                        router.push(`/profile/${user?.id}`);
                                }} type="button" className={`font-inter_bold text-[16px] px-[14px] py-[6px] ${Object.keys(changes).length > 0 ? "bg-[#FF3C3C] hover:bg-orange-700 text-white" : "bg-[#3B3B3B] hover:bg-[#404040] text-[#2B2B2B]"} rounded-lg transition-colors`}>
                                    Cancel
                                </button>
                                <button type={Object.keys(changes).length > 0 ? "submit" : "button"} className={`font-inter_bold text-[16px] px-[20px] py-[6px] ${Object.keys(changes).length > 0 ? "bg-[#FFA435] hover:bg-yellow-600 text-white" : "bg-[#3B3B3B] hover:bg-[#404040] text-[#2B2B2B]"} rounded-md transition-colors`}>Save Changes</button>
                            </div>
                        </form>

                        <div className="flex gap-1 items-center">
                            <p className="font-inter_bold text-[20px]">Security</p>
                            <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.25 6.5H11.375V4.78571C11.375 2.42 9.415 0.5 7 0.5C4.585 0.5 2.625 2.42 2.625 4.78571V6.5H1.75C0.7875 6.5 0 7.27143 0 8.21429V16.7857C0 17.7286 0.7875 18.5 1.75 18.5H12.25C13.2125 18.5 14 17.7286 14 16.7857V8.21429C14 7.27143 13.2125 6.5 12.25 6.5ZM7 14.2143C6.0375 14.2143 5.25 13.4429 5.25 12.5C5.25 11.5571 6.0375 10.7857 7 10.7857C7.9625 10.7857 8.75 11.5571 8.75 12.5C8.75 13.4429 7.9625 14.2143 7 14.2143ZM4.375 6.5V4.78571C4.375 3.36286 5.5475 2.21429 7 2.21429C8.4525 2.21429 9.625 3.36286 9.625 4.78571V6.5H4.375Z" fill="white"/>
                            </svg>
                        </div>

                        <div className="w-full h-[.1rem] bg-white"></div>

                        <form onSubmit={handleChangePass}>
                            <div className="flex flex-col gap-[1.5rem]">
                                <p className="font-inter mb-[.3rem]">Change password</p>
                                <input type="password" onChange={(e) => setOldPassword(e.target.value)} className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[23rem] h-[2.5rem] mt-[-1.25rem]" placeholder="Old password" style={{border: `0.07rem solid #a2a2a2`}}></input>
                                <input type="password" onChange={(e) => setNewPassword(e.target.value)} className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[23rem] h-[2.5rem]" placeholder="New password" style={{border: `0.07rem solid #a2a2a2`}}></input>
                                <input type="password" onChange={(e) => setNew2Password(e.target.value)} className="rounded-[.5rem] bg-[#40494e] pl-[.75rem] placeholder:text-[#d2d2d2] w-[23rem] h-[2.5rem]" placeholder="Confirm password" style={{border: `0.07rem solid #a2a2a2`}}></input>
                                {new_password2 && new_password2 !== new_password && (
                                    <p className="text-red-500">Passwords not match</p>
                                )}
                            </div>
                            <div className="flex items-center justify-center flex-row-reverse gap-[1rem]">
                                <button type="submit" className={`font-inter_bold text-[16px] px-[20px] py-[6px] ${old_password && new_password && new_password2 && new_password === new_password2 ? "bg-[#FFA435] hover:bg-yellow-600 text-white" : "bg-[#3B3B3B] hover:bg-[#404040] text-[#2B2B2B]"} rounded-md transition-colors`}>Changes</button>
                            </div>

                        </form>

                    </div>
                </div>

            </ProtectedRoute>

        </>
    )
}