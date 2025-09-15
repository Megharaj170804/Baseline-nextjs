"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Image } from 'lucide-react';

export default function LazyImageGallery() {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [viewedImages, setViewedImages] = useState<Set<number>>(new Set());

  // Simulate image data
  const images = [
    { id: 1, title: 'Megharaj Dandgavhal', color: 'from-green-400 to-blue-500' },
    { id: 2, title: 'Sumit Jain', color: 'from-orange-400 to-pink-500' },
    { id: 3, title: 'Shreyas Chougule', color: 'from-green-500 to-teal-500' },
    { id: 4, title: 'Samyak Hirap', color: 'from-yellow-400 to-orange-500' },
    { id: 5, title: 'Soham Kale', color: 'from-purple-400 to-blue-600' },
    { id: 6, title: 'Virag Ajmera', color: 'from-gray-300 to-blue-400' },
  ];

  const simulateImageLoad = (imageId: number) => {
    setTimeout(() => {
      setLoadedImages(prev => new Set(prev).add(imageId));
    }, Math.random() * 1000 + 500); // Random delay 500-1500ms
  };

  const handleImageView = (imageId: number) => {
    if (!loadedImages.has(imageId)) {
      simulateImageLoad(imageId);
    }
    setViewedImages(prev => new Set(prev).add(imageId));
  };

  useEffect(() => {
    // Create intersection observer for lazy loading simulation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageId = parseInt(entry.target.getAttribute('data-image-id') || '0');
            if (imageId && !viewedImages.has(imageId)) {
              handleImageView(imageId);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const imageElements = document.querySelectorAll('[data-image-id]');
    imageElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [viewedImages]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Badge variant="secondary">
          <Image className="h-3 w-3 mr-1" />
          Loaded: {loadedImages.size}/{images.length}
        </Badge>
        <Badge variant="secondary">
          <Eye className="h-3 w-3 mr-1" />
          Viewed: {viewedImages.size}/{images.length}
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image) => (
          <Card 
            key={image.id} 
            className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
            data-image-id={image.id}
          >
            <CardContent className="p-0">
              <div className="h-32 relative">
                {loadedImages.has(image.id) ? (
                  <div className={`w-full h-full bg-gradient-to-br ${image.color} flex items-center justify-center text-white font-medium`}>
                    {image.title}
                  </div>
                ) : viewedImages.has(image.id) ? (
                  <div className="w-full h-full bg-slate-200 animate-pulse flex items-center justify-center">
                    <div className="text-slate-500 text-sm">Loading...</div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                    <Image className="h-8 w-8 text-slate-400" />
                  </div>
                )}
                
                <div className="absolute top-2 right-2">
                  {loadedImages.has(image.id) ? (
                    <Badge variant="secondary" className="text-xs">Loaded</Badge>
                  ) : viewedImages.has(image.id) ? (
                    <Badge variant="outline" className="text-xs">Loading</Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs">Lazy</Badge>
                  )}
                </div>
              </div>
              
              <div className="p-3">
                <h4 className="font-medium text-sm">{image.title}</h4>
                <p className="text-xs text-slate-600">ID: {image.id}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
        <strong>Lazy Loading Demo:</strong> Images load only when they enter the viewport. 
        This reduces initial bundle size and improves performance by loading resources on-demand.
      </div>
    </div>
  );
}