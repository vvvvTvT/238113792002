import React, { useState } from 'react';
import { cn } from '@/lib/utils';

const FloatingContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // 联系方式数据
  const contactInfo = {
    phone: '400-123-4567',
    email: 'contact@qixiaoma.com',
    wechat: 'qixiaoma_service',
    address: '北京市海淀区中关村科技园区'
  };
  
  return (
    <div className="fixed bottom-32 right-6 z-40">
      {/* 悬浮球按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white shadow-lg flex items-center justify-center transition-all duration-300 z-10 ${
          isOpen ? 'scale-110' : 'hover:scale-110'
        }`}
        aria-label={isOpen ? "关闭联系方式面板" : "打开联系方式面板"}
      >
        <i className={`fa-solid ${isOpen ? 'fa-times' : 'fa-comment-dots'} text-xl`}></i>
      </button>
      
      {/* 毛玻璃面板 */}
       <div 
         className={cn(
           "absolute bottom-0 right-full w-72 bg-white/80 backdrop-blur-md rounded-xl shadow-xl p-6 transition-all duration-300 transform z-0 mr-4",
           isOpen 
             ? "opacity-100 translate-x-0" 
             : "opacity-0 -translate-x-10 pointer-events-none"
         )}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-address-card text-purple-600 mr-2"></i>
          联系我们
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <i className="fa-solid fa-phone text-purple-600 mt-1 mr-3 w-5 text-center"></i>
            <span className="text-gray-700">{contactInfo.phone}</span>
          </div>
          
          <div className="flex items-start">
            <i className="fa-solid fa-envelope text-purple-600 mt-1 mr-3 w-5 text-center"></i>
            <span className="text-gray-700">{contactInfo.email}</span>
          </div>
          
          <div className="flex items-start">
            <i className="fa-brands fa-weixin text-purple-600 mt-1 mr-3 w-5 text-center"></i>
            <span className="text-gray-700">{contactInfo.wechat}</span>
          </div>
          
          <div className="flex items-start">
            <i className="fa-solid fa-map-marker-alt text-purple-600 mt-1 mr-3 w-5 text-center"></i>
            <span className="text-gray-700">{contactInfo.address}</span>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <button className="w-full py-2 bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white font-medium rounded-lg hover:shadow-md transition-all duration-300">
            立即咨询
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloatingContact;