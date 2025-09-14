"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from '@/styles/CreateBlog.module.css'
import MarkdownPreview from '@uiw/react-markdown-preview'
import MDEditor from "@uiw/react-md-editor";
import { ICommand, commands } from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import { useNotification } from "@/context/NotificationContext";
import ImageCropper from "@/components/ImageCropper";
import ProtectedRoute from "@/components/ProtectedRoute";

type Tag = {
    tag_id: number;
    tag_name: string;
}

interface BlogPost {
    blog_id: number;
    title: string;
    brief_desc: string;
    content: string;
    raw_tags: string;
    thumbnail: string | File;
}

type BlogPostKey = keyof BlogPost
type BlogPostValue = string | File

export default function BlogUpdate() {
    const searchParams = useSearchParams();
    const blogID = Number(searchParams.get("blogID"));

    const router = useRouter();

    const { addNotification, updateNotification } = useNotification();
    const [loadingBlog, setLoadingBlog] = useState(true);

    const [formData, setFormData] = useState<BlogPost>({
            blog_id: -1,
            title: '',
            brief_desc: '',
            content: '',
            raw_tags: '',
            thumbnail: ''
        });
    const [changes, setChanges] = useState<Partial<BlogPost>>({});
    
    const [isCropping, setIsCropping] = useState(false);
    const [originalThumbnailUrl, setOriginalThumbnailUrl] = useState<string>("");
    const [originalthumbnail, setOriginalThumbnail] = useState<string>("");
    const [previewthumbnail, setPreviewThumbUrl] = useState<string>("");
    
    // const [images, setImages] = useState<File[]>([]); // to upload later
    const [imagesMap, setImagesMap] = useState<Map<string, File>>(new Map());
    const [imgCropper, setImgCropper] = useState(false);

    const [tags, setTags] = useState<string[]>([]);
    const [tagChange, setTagChange] = useState(false);
    const [newtag, setNewTag] = useState<string>("");

    const md_placeholder = "Content is empty. Start writing to get started"

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const blog_res = await fetch(`/api/blog/get?blogID=${encodeURIComponent(blogID)}`, {cache: "no-store",
                    method: "GET",
                    headers: {'Content-Type': 'application/json'}});
                    
                // if (blog_res.status === 404) notFound();
    
                if (!blog_res.ok){
                    // setBlogError(true);
                }
                else {
                    const blog_data = await blog_res.json();
                    setFormData({
                        blog_id: blog_data.message.blog_id,
                        title: blog_data.message.title,
                        brief_desc: blog_data.message.brief_desc ?? "",
                        content: blog_data.message.content,
                        thumbnail: blog_data.message.thumbnail,
                        raw_tags: blog_data.message.tags.map((tag: Tag) => tag.tag_name).join(", ") ,
                    });

                    setTags(blog_data.message.tags.map((tag: Tag) => tag.tag_name))

                    setOriginalThumbnailUrl(blog_data.message.thumbnail);
                    setOriginalThumbnail(blog_data.message.thumbnail);
                    setPreviewThumbUrl(blog_data.message.thumbnail);
                }
                setLoadingBlog(false);
                
            } catch (error) {
                // setBlogError(true);
                setLoadingBlog(false);
            }
            finally {
                setLoadingBlog(false);
            }
        };

        fetchBlog();
    }, []);

    const handleInputChange = (field: BlogPostKey, value: BlogPostValue) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        
        if (field === 'thumbnail') {
            
            // For files, always track as changed if a file is selected
            if (value instanceof File && !isCropping) {
                // Revoke previous blob URL to prevent memory leaks
                if (originalthumbnail.startsWith('blob:')) {
                    URL.revokeObjectURL(originalthumbnail);
                }

                setChanges(prev => ({ ...prev, [field]: value }))
                setOriginalThumbnail(URL.createObjectURL(value));
                setPreviewThumbUrl(URL.createObjectURL(value));
                setIsCropping(true);
                setImgCropper(true);
            } else if (value instanceof File && isCropping) {
                // Just update the file without reopening cropper
                setChanges(prev => ({ ...prev, [field]: value }));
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

    const addTag = () => {
        if (newtag.trim() && !tags.includes(newtag.trim())){
            const updatetag = [...tags, newtag.trim()]
            setTags(updatetag);
            setNewTag("");

            setChanges(prev => ({
                ...prev,
                raw_tags: updatetag.join(", ")
            }));
            // setTagChange(true);
        }
    }

    const removeTag = (removetag: string) => {
        const updatetag = tags.filter(tag => tag !== removetag)
        setTags(updatetag);

        setChanges(prev => ({
            ...prev,
            raw_tags: updatetag.join(", ")
        }));
        // setTagChange(true);
    }

    const insertImage: ICommand = {
        name: "image-uploader",
        keyCommand: "image-uploader",
        buttonProps: { "aria-label": "Upload Image" },
        icon: <span>🖼️</span>,
        execute: async (state, api) => {
        // Trigger file input
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";

        input.onchange = async (e: Event) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0];
            if (!file) return;

            // Convert to blob URL (for preview)
            const imageUrl = URL.createObjectURL(file);

            // Markdown image syntax
            const imageMarkdown = `![alt text](${imageUrl})`;
            api.replaceSelection(imageMarkdown);

            // setImages(prev => [...prev, file]);
            setImagesMap(prev => {
                const newMap = new Map(prev);
                newMap.set(imageUrl, file);
                return newMap;
            });
        };

        input.click();
        },
    };

    const handleUpdate = async () => {

        const noti = addNotification("Updating", "loading");

        const formData = new FormData();
        formData.append('blog_id', blogID as any);
        
        Object.entries(changes).forEach(([key, value]) => {
            if (key === 'thumbnail' && value instanceof File)
                formData.append('thumb', value);
            else
                formData.append(key, String(value));
        })

        if (tagChange)
            formData.append("raw_tags", tags.join(", "));

        const blobToreal: Record<string, string> = {};
        let img_error = false

        for (const [bloburl, image] of imagesMap.entries()) {
            const send_img_form = new FormData();
            send_img_form.append("blog", blogID as any);
            send_img_form.append("image", image);
            send_img_form.append("image_type", "content");

            const send_img_res = await fetch("/api/blog/upload_image", {
                method: "POST",
                body: send_img_form,
                credentials: "include",
            });

            if (!send_img_res.ok){
                img_error = true;
                break;
            }
            else {
                const url_data = await send_img_res.json();
                const realurl = url_data.message.image.replace(/^http:\/\//, "https://");
                blobToreal[bloburl] = realurl;
            }
        }

        if (img_error) {
            // alert("Failed to create blog");
            updateNotification(noti, {message: "Failed to update blog", type: "error"});
            return;
        }
        else {

            let finalmarkdown = formData.get("content") as string;
            
            for (const [bloburl, realurl] of Object.entries(blobToreal))
                finalmarkdown = finalmarkdown.replaceAll(bloburl, realurl);


            const update_res = await fetch("/api/blog/update", {
                method: "PATCH",
                credentials: "include",
                body: formData,
            })
            
            if (!update_res.ok){
                updateNotification(noti, {message: "Failed to update blog", type: "error"});
                // alert("Failed to create blog");
                return;
            }

            // alert("Create Blog Successfully");
            updateNotification(noti, {message: "Updated Blog", type: "success"});

            router.push(`/blogs/blog/${blogID}`)
        }

    };

  return (
        <ProtectedRoute>
            {loadingBlog ? (
                <div>
                    Loading....
                </div>
            ) : (
                <div className="min-h-screen text-white p-6">
                    <div className="mt-[5rem] max-w-4xl mx-auto flex flex-col items-center">
                        <h1 className="text-[30px] w-[90%] mb-3 font-inter_bold">Edit post</h1>
                        
                        <form onSubmit={handleUpdate} className="space-y-6 w-[100%] flex flex-col items-center">
                            {/* Title Field */}
                            <div className="w-[93%] mb-0">
                                <input type="text" onChange={(e) => handleInputChange("title", e.target.value)} value={formData.title || ""}
                                className={`${styles.custom_title_input} w-full text-[20px] font-inter_bold rounded-lg px-4 py-3 text-white focus:outline-none`}
                                placeholder="Title" required/>
                            </div>

                            {/* Description Field */}
                            <div className="w-[93%]">
                                <input type="text" onChange={(e) => handleInputChange("brief_desc", e.target.value)} value={formData.brief_desc || ""}
                                className={`${styles.custom_brief_input} w-full text-[20px] font-inter_italic rounded-lg px-4 py-3 focus:outline-none`}
                                placeholder="Brief description (optional)"/>
                            </div>

                            {/* Thumbnail Upload */}
                            <div className="w-[100%] flex flex-col items-center">
                                <div className="relative w-[100%]">
                                    <input type="file" ref={fileInputRef} accept="image/*" onChange={(e) => e.target.files?.[0] && handleInputChange("thumbnail", e.target.files[0])} className="hidden"></input>
                                    <label
                                        className={`${styles.custom_thumbnail_background} block w-full h-[345px] border-2 border-[#727272] rounded-lg cursor-pointer hover:border-gray-500 transition-colors`}>
                                        {previewthumbnail ? (
                                            <img
                                                src={previewthumbnail}
                                                alt="Thumbnail preview"
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center h-full">
                                            </div>
                                        )}
                                    </label>
                                </div>
                                <div className="flex justify-between w-[50%]">
                                    <button type="button" onClick={() => fileInputRef.current?.click()} className="mt-3 px-4 py-2 font-inter_bold text-[16px] bg-[#FFA435] hover:bg-yellow-600 text-white rounded-lg transition-colors">
                                        Select Thumbnail
                                    </button>
                                    <button type="button" onClick={() => {
                                        setPreviewThumbUrl(originalThumbnailUrl);
                                        setOriginalThumbnail(originalThumbnailUrl);
                                        
                                        if (originalthumbnail.startsWith('blob:')) {
                                            URL.revokeObjectURL(originalthumbnail);
                                        }
                                        
                                        setFormData(prev => ({ ...prev, thumbnail: originalThumbnailUrl }));
                                        setChanges(prev => {
                                            const newChanges = { ...prev };
                                            delete newChanges.thumbnail;
                                            return newChanges;
                                        });
                                        
                                        if (fileInputRef.current) {
                                            fileInputRef.current.value = "";
                                        }
                                        setIsCropping(false);
                                        setImgCropper(false);
                                    }} className="mt-3 px-4 py-2 font-inter_bold text-[16px] bg-[#FF3C3C] hover:bg-orange-700 text-white rounded-lg transition-colors">
                                        Revert
                                    </button>
                                </div>

                                {imgCropper && (
                                    <ImageCropper imageSrc={originalthumbnail} type="thumbnail" setPreview={setPreviewThumbUrl} setModal={(status) => {
                                        setImgCropper(status);
                                        setIsCropping(false);
                                    }} 
                                    setFile={((file) => {
                                        handleInputChange("thumbnail", file);
                                    })}></ImageCropper>
                                )}
                            </div>

                            {/* Content Field */}
                            <div className="w-[93%]">
                                {/* <textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} rows={12}
                                    className={`${styles.custom_brief_input} text-[20px] w-full rounded-lg px-4 py-3 focus:outline-none`}
                                    placeholder="Blog's content........."/> */}
                                <MDEditor value={formData.content} onChange={(e) => handleInputChange("content", e || "")} className={styles.w_md_editor_toolbar} commands={[...commands.getCommands(),insertImage]} height="384px" preview="edit"
                                    style={{fontSize: "20px", outline: 'none', background: "#2b2b2b"}}></MDEditor>
                            </div>

                            <h3 className="text-[25px] w-[90%] mb-3 font-inter_bold">Content Preview</h3>
                            <div className="w-[93%]">
                                <div className="bg-[2b2b2b] rounded-lg px-4 py-3 overflow-y-auto h-[500px]">
                                    {formData.content ? <MarkdownPreview source={formData.content} style={{ 
                                        backgroundColor: 'transparent', // Remove black background
                                        padding: '1rem',
                                        color: '#D2D2D2'
                                    }}
                                    // className={blogstyles.blogpreview}
                                    wrapperElement={{
                                        "data-color-mode": "dark"
                                    }}
                                    ></MarkdownPreview>
                                    : 
                                    <MarkdownPreview source={md_placeholder} style={{ 
                                        backgroundColor: 'transparent', // Remove black background
                                        padding: '1rem',
                                        color: 'rgba(210, 210, 210, 0.4)'
                                    }}
                                    wrapperElement={{
                                        "data-color-mode": "dark"
                                    }}
                                    ></MarkdownPreview>}
                                    
                                </div>
                            </div>

                            {/* Tags Section */}
                            <div className="w-[93%]">
                                <label className="block text-[20px] font-inter text-[#DDDDDD] mb-3">
                                    Blog's tag:
                                </label>
                                
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {tags.map((tag, index) => (
                                        <span key={index} className="group relative bg-[#5B5B5B] text-[16px] font-inter inline-flex items-center px-4 py-[5.5px] text-white rounded-full">
                                            {tag}
                                            <button type="button" onClick={() => removeTag(tag)} className="absolute top-0 right-0 translate-x-[3px] -translate-y-[3px] hidden text-white bg-red-600 rounded-full w-4 h-4 text-[10px] font-inter group-hover:flex items-center justify-center">
                                                x
                                            </button>
                                        </span>
                                    ))}
                                    <div className="flex gap-2">
                                        <input type="text" value={newtag} onChange={(e) => setNewTag(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                            className="w-[6.2rem] font-inter text-[16px] border border-[#5B5B5B] rounded-l-4xl px-3 py-2 text-white placeholder-[#5B5B5B]"
                                            placeholder="+ Add tag"></input>
                                    </div>
                                </div>

                            </div>

                        </form>
                        {/* Action Buttons */}
                        <div className="flex justify-end gap-3 pt-6 max-w-4xl mx-auto w-[92.5%]">
                            <button type="button" className={`font-inter_bold text-[16px] px-[14px] py-[6px] ${Object.keys(changes).length > 0 ? "bg-[#FF3C3C] hover:bg-orange-700 text-white" : "bg-[#3B3B3B] hover:bg-[#404040] text-[#2B2B2B]"} rounded-lg transition-colors`}>
                                Cancel
                            </button>
                            <button type="submit" onClick={(e) => {
                                e.preventDefault();
                                if (Object.keys(changes).length > 0) {
                                    handleUpdate();
                                }
                            }}
                            className={`font-inter_bold text-[16px] px-[20px] py-[6px] ${Object.keys(changes).length > 0 ? "bg-[#FFA435] hover:bg-yellow-600 text-white" : "bg-[#3B3B3B] hover:bg-[#404040] text-[#2B2B2B]"} rounded-md transition-colors`}>
                                Post
                            </button>
                        </div>
                    </div>
                </div>

            )}

        </ProtectedRoute>
  );
}
