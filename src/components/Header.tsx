import React, { useState } from 'react';
import { cn } from '@/lib/utils';

const Header = ({ setActiveFeature }: { setActiveFeature: (featureId: string) => void }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-sm bg-gradient-to-r from-[#f2f3ffd6] via-[#e8e5ffd6] to-[#f1e3f9d6]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center gap-x-2">
              <img
                src="https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250728100345.png"
                alt="Logo"
                className="h-7"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8">
              <a 
                href="/" 
                className="text-gray-900 hover:text-indigo-600 font-medium"
              >首页</a>
              <a 
                href="/features" 
                className="text-gray-900 hover:text-indigo-600 font-medium"
              >产品功能</a>
              <a 
                href="/customer-cases" 
                className="text-gray-900 hover:text-indigo-600 font-medium"
              >客户案例</a>
              <a 
                href="/pricing" 
                className="text-gray-900 hover:text-indigo-600 font-medium"
              >定价</a>
            <a href="https://huihuacundang.cn" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-indigo-600 font-medium flex items-center gap-1">私有化<i class="fa-solid fa-external-link-alt text-xs"></i></a>
             <a href="https://shc.huihuacundang.com" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-indigo-600 font-medium flex items-center gap-1">
  帮助中心
  <i class="fa-solid fa-external-link-alt text-xs"></i>
</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;