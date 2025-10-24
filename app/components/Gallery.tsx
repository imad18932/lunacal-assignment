"use client";
import { useState } from "react";

export default function Gallery() {
  const [images, setImages] = useState<string[]>([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const uploaded = Array.from(files).map((file) => URL.createObjectURL(file));
      setImages([...images, ...uploaded]);
    }
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg w-full mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Gallery</h2>
        <label className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer">
          + Add Image
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageUpload}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.length === 0 ? (
          <p className="text-gray-500 col-span-3 text-center">
            No images added yet.
          </p>
        ) : (
          images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Upload ${index}`}
              className="rounded-lg h-32 w-full object-cover"
            />
          ))
        )}
      </div>
    </div>
  );
}
