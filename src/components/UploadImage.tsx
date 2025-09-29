'use client'

import { useState, useRef } from 'react'
import { UploadCloud, X } from 'lucide-react'

export default function UploadImage({
    onImageChange,
    defaultImage,
}: {
    onImageChange: (file: File | null) => void
    defaultImage?: string
}) {
    const [image, setImage] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(defaultImage || null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && file.type.startsWith('image/')) {
            setImage(file)
            setPreview(URL.createObjectURL(file))
            onImageChange(file)
        }
    }

    const removeImage = () => {
        setImage(null)
        setPreview(null)
        onImageChange(null)
    }

    return (
        <div
            className="border border-dashed border-gray-400 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition relative bg-white/5"
            onClick={() => fileInputRef.current?.click()}
        >
            {preview ? (
                <div className="relative w-full max-w-xs mx-auto">
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            removeImage()
                        }}
                        className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-red-600 transition"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ) : (
                <div className="flex flex-col items-center space-y-2 text-gray-400">
                    <UploadCloud className="w-8 h-8" />
                    <p className="text-sm">Click or drag to upload an image</p>
                </div>
            )}
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                ref={fileInputRef}
                className="hidden"
            />
        </div>
    )
}
