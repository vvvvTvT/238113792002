import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// 轮播项类型定义
interface CarouselItem {
  id: number;
  type: 'image' | 'video';
  url: string;
  alt?: string;
}

interface CarouselProps {
  items?: CarouselItem[];
  height?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  children?: React.ReactNode;
  showArrows?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({
  items,
  height = 'h-64',
  autoPlay = true,
  autoPlayInterval = 5000,
  children,
  showArrows = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<number | null>(null);



  // 下一张
   const nextSlide = () => {
     if (isTransitioning) return;
     setIsTransitioning(true);
     const totalSlides = children ? React.Children.count(children) : items?.length || 0;
     setCurrentIndex((prev) => (totalSlides > 0 ? (prev === totalSlides - 1 ? 0 : prev + 1) : 0));
   };

  // 上一张
   const prevSlide = () => {
     if (isTransitioning) return;
     setIsTransitioning(true);
     const totalSlides = children ? React.Children.count(children) : items?.length || 0;
     setCurrentIndex((prev) => (totalSlides > 0 ? (prev === 0 ? totalSlides - 1 : prev - 1) : 0));
   };

  // 跳转到指定幻灯片
  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  // 自动播放
  useEffect(() => {
    if (autoPlay) {
      intervalRef.current = setInterval(nextSlide, autoPlayInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval]);

  // 过渡结束处理
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // 鼠标悬停时暂停自动播放
  const handleMouseEnter = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // 鼠标离开时恢复自动播放
  const handleMouseLeave = () => {
    if (autoPlay) {
      intervalRef.current = setInterval(nextSlide, autoPlayInterval);
    }
  };

  // 如果没有子元素且没有items，返回null
  if (!children && (!items || items.length === 0)) return null;

  return (
    <div 
      className="relative w-full overflow-hidden rounded-xl"
      style={{ height: height }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 轮播内容 */}
      <div 
        className={cn(
          "flex transition-transform duration-500 ease-in-out",
          isTransitioning ? "transition-all" : ""
        )}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {children ? (
          // 如果有子元素，使用子元素作为轮播项
           React.Children.toArray(children).map((child, index) => (
             <div key={index} className="min-w-full h-full w-full">
               {child}
             </div>
           ))
        ) : (
          // 否则使用items作为轮播项
           items?.map((item) => (
             <div key={item.id} className="min-w-full h-full w-full">
               {item.type === 'image' ? (
                 <img
                   src={item.url}
                   alt={item.alt || `Slide ${item.id}`}
                   className="w-full h-full object-cover"
                 />
               ) : (
                 <video
                   src={item.url}
                   alt={item.alt || `Video ${item.id}`}
                   className="w-full h-full object-cover"
                   autoPlay
                   muted
                   loop
                 />
               )}
             </div>
           ))
        )}
      </div>

       {/* 导航按钮 - 仅在showArrows为true时显示 */}
       {showArrows && (
         <>
           <button
             onClick={prevSlide}
             className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
             aria-label="Previous slide"
           >
             <i className="fa-solid fa-chevron-left"></i>
           </button>
           
           <button
             onClick={nextSlide}
             className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
             aria-label="Next slide"
           >
             <i className="fa-solid fa-chevron-right"></i>
           </button>
         </>
       )}

      {/* 指示器 */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {children ? (
          // 如果有子元素，根据子元素数量渲染指示器
          Array.from({ length: React.Children.count(children) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentIndex === index ? "bg-white w-8" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))
        ) : (
          // 否则根据items数量渲染指示器
          items?.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentIndex === index ? "bg-white w-8" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Carousel;
