"use client";

import React, { useState, useCallback, useEffect } from "react";
import Cropper from "react-easy-crop";

interface ImageCropperProp {
    imageSrc: string;
    type: "thumbnail" | "avatar";
    setPreview: (src: string) => void;
    setModal: (status: boolean) => void;
    setFile: (file: File) => void;
}

export default function ImageCropper({imageSrc, type, setPreview, setModal, setFile}: ImageCropperProp) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [initialCroppedArea, setInitialCroppedArea] = useState<any>(null);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

    // When crop is complete, save area pixels
    const onCropComplete = useCallback((_: any, croppedAreaPixels: any) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    // Generate cropped image from canvas
    const createImage = (url: string) => new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.addEventListener("load", () => resolve(image));
        image.addEventListener("error", (error) => reject(error));
        image.setAttribute("crossOrigin", "anonymous"); // for cross-origin images
        image.src = url;
    });

    const getCroppedImg = async (imageSrc: string, crop: any): Promise<string> => {
        const image = await createImage(imageSrc);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) return "";

        canvas.width = crop.width;
        canvas.height = crop.height;

        ctx.drawImage(
            image,
            crop.x,
            crop.y,
            crop.width,
            crop.height,
            0,
            0,
            crop.width,
            crop.height
        );

        return new Promise((resolve) => (
            canvas.toBlob((blob) => {
                if (blob) {
                    const url = URL.createObjectURL(blob);
                    const file = new File([blob], type === "avatar" ? "avatar.jpg" : "thumbnail.jpg", {type: "image/jpeg"});
                    
                    setFile(file);
                    resolve(url);   // 👉 blob URL instead of base64
                } else {
                    resolve("");
                }
            }, "image/jpeg")
        ));
    };

    // Export cropped image
    const setCroppedImage = useCallback(async (croparea: any) => {
        if (!imageSrc || !croparea) return;
        try {
            const cropped = await getCroppedImg(imageSrc, croparea);
            setPreview(cropped);
        }
        catch (error) {
        }
    }, [imageSrc, croppedAreaPixels]);

    const onMediaLoaded = useCallback(async (mediaSize: { width: number; height: number; naturalWidth: number; naturalHeight: number }) => {
        const { width, height, naturalWidth , naturalHeight } = mediaSize;
        const aspectRatio = type === "avatar" ? 1 : 810 / 524;

        
        let cropWidth, cropHeight;
        if (naturalWidth / naturalHeight > aspectRatio) {
            // Image is wider than the desired aspect ratio
            cropHeight = height;
            cropWidth = height * aspectRatio;
        } else {
            // Image is taller than the desired aspect ratio
            cropWidth = width;
            cropHeight = width / aspectRatio;
        }

        cropWidth = cropWidth * naturalWidth/width;
        cropHeight = cropHeight * naturalHeight/height;

        const x = Math.max(0, (naturalWidth - cropWidth)/2);
        const y = Math.max(0, (naturalHeight - cropHeight)/2);

        const initialCrop = { x, y, width: cropWidth, height: cropHeight };
        setInitialCroppedArea(initialCrop);
        setCroppedAreaPixels(initialCrop);
        setZoom(1); // No zoom to match natural size

        const cropped = await getCroppedImg(imageSrc, initialCrop);
        setPreview(cropped);
    }, [imageSrc, type, setPreview]);

    const handleCancel = useCallback(() => {
        setModal(false);
        if (initialCroppedArea) {
            // Generate the cropped image even on cancel
            setCroppedImage(initialCroppedArea);
        }
    }, [initialCroppedArea, setCroppedImage, setModal]);

    return (
        <div className=" fixed inset-0 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
            <div className="w-[80rem] h-[42rem] p-[1rem_0_1rem_0] bg-[#2b2b2b] flex flex-col items-center justify-center rounded-[.75rem] shadow-[0_0_1rem_rgba(0,0,0,0.5)]" style={{border: `2px solid #3b3b3b`}}>
                {/* Cropper */}
                {imageSrc && (
                    <>
                        <div className="relative w-[60rem] h-[36rem] bg-black">
                            <Cropper
                                image={imageSrc}
                                crop={crop}
                                zoom={zoom}
                                aspect={type === "avatar" ? 1 : 810 / 524}
                                cropShape={type === "avatar" ? "round" : "rect"} // 👈 circle crop
                                showGrid={false}
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={onCropComplete}
                                onMediaLoaded={onMediaLoaded}
                            />
                        </div>
                        <input className="mt-[.5rem]" type="range" min={1} max={3} step={0.1} value={zoom} onChange={(e) => setZoom(Number(e.target.value))}></input>

                        <div className="flex gap-[2rem]">
                            <button className="mt-[.6rem] w-[6rem] cursor-pointer hover:brightness-[80%] px-4 py-2 bg-blue-600 text-white rounded" onClick={() => {
                                setModal(false);
                                setCroppedImage(croppedAreaPixels);
                            }}>
                                Save
                            </button>

                            <button className="mt-[.6rem] w-[6rem] cursor-pointer hover:brightness-[80%] px-4 py-2 bg-blue-600 text-white rounded" onClick={() => {
                                handleCancel();
                                // setCroppedImage();
                            }}>
                                Cancel
                            </button>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}
