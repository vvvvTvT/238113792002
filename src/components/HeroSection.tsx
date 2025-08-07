import React from 'react';
import { cn } from '@/lib/utils';
import Carousel from './Carousel';

const HeroSection = () => {
  // 定义多个banner数据
  const banners = [
    {
      id: 1, 
      title: "企小码会话存档",
      subtitle: "让每个对话都<span>更有价值</span>",
      ctaPrimary: "立即咨询",
      ctaSecondary: "免费试用",
      mediaItems: [
        {
          id: 1,
          type: 'image',
          url: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Chat%20interface%20showing%20conversation%20archiving%2C%20clean%20UI%20design%2C%20blue%20theme&sign=df96f723ad956e26091037105db82528',
          alt: '会话存档界面'
        },
        {
          id: 2,
          type: 'video',
          url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          alt: '产品功能演示视频'
        }
      ]
    },
    {
      id: 2,
      title: "智能风险审计",
      subtitle: "实时监控<span>合规风险</span>",
      ctaPrimary: "了解功能",
      ctaSecondary: "申请演示",
      mediaItems: [
        {
          id: 3,
          type: 'image',
          url: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Compliance%20audit%20interface%20with%20risk%20alerts%2C%20security%20theme&sign=2d5c2c3fe8ae00673e7db93f47a71662',
          alt: '风险审计界面'
        }
      ]
    },
    {
      id: 3,
      title: "数据分析中心",
      subtitle: "挖掘对话<span>数据价值</span>",
      ctaPrimary: "查看报表",
      ctaSecondary: "联系顾问",
      mediaItems: [
        {
          id: 4,
          type: 'image',
          url: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Data%20analysis%20dashboard%20showing%20conversation%20metrics%2C%20charts%20and%20graphs&sign=0a8904b453f0f50db2e1e3c5de577d99',
          alt: '数据分析面板'
        }
      ]
    }
  ];

  return (
    <section className="relative bg-gradient-to-r from-[#f2f3ffd6] via-[#e8e5ffd6] to-[#f1e3f9d6] py-40 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
         {/* 整个区域作为轮播容器 */}
          <Carousel height="100%" autoPlay autoPlayInterval={10000} showArrows={false}>
           {banners.map((banner) => (
             <div key={banner.id} className="flex flex-col lg:flex-row items-center justify-center gap-12 h-full p-8">
               {/* Content */}
               <div className="w-full lg:w-1/2 space-y-12 z-10">
                 <div className="space-y-4">
                   <div className="flex items-center gap-x-3">
                     <img
                       src="https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250728100345.png"
                       alt="企小码 Logo"
                       className="w-[156.49px] h-[39.78px]"
                     />
                   </div>
                   
                   <h1 className="text-5xl font-bold text-gray-900 leading-tight">{banner.title}</h1>
                   <p className="text-2xl text-gray-700">
                     {banner.subtitle.split('<span>')[0]}
                     <span className="text-[#806aed]">
                       {banner.subtitle.split('<span>')[1]?.split('</span>')[0]}
                     </span>
                     {banner.subtitle.split('</span>')[1]}
                   </p>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-4 pt-12">
                   <button className="px-8 py-4 bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                     {banner.ctaPrimary}
                   </button>
                   <button className="px-8 py-4 bg-white text-[#1975ff] font-semibold rounded-lg border border-[#1975ff] hover:shadow-lg transition-all duration-300">
                     {banner.ctaSecondary}
                   </button>
                 </div>
               </div>
               
               {/* Media */}
               <div className="w-full lg:w-1/2 z-10">
                 <div className="bg-white p-5 rounded-2xl shadow-xl w-full">
                   <div className="aspect-video w-full">
                     <Carousel 
                       items={banner.mediaItems} 
                       height="100%" 
                       autoPlay 
                       autoPlayInterval={4000} 
                     />
                   </div>
                 </div>
               </div>
               

             </div>
           ))}
         </Carousel>
      </div>
      
      {/* Background Effect */}
      <div className="absolute bottom-0 left-1/4 w-96 h-32 bg-[#d3d4ff] blur-3xl rounded-full opacity-70" />
    </section>
  );
};

export default HeroSection;