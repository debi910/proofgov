import React from 'react';

const ImageGallery = ({ images, title }) => {
    if (!images || images.length === 0) return null;

    return (
        <div className="mt-4">
            {title && <h4 className="text-sm font-medium text-gray-700 mb-2">{title}</h4>}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, index) => (
                    <div key={index} className="flex-shrink-0 relative h-24 w-24 border rounded-lg overflow-hidden group">
                        <img
                            src={img}
                            alt={`Evidence ${index + 1}`}
                            className="h-full w-full object-cover"
                        />
                        {/* Simple zoom on hover could be added here */}
                        <a
                            href={img}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageGallery;
