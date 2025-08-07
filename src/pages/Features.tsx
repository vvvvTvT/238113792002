import React from 'react';
import Header from '@/components/Header';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

export async function prerender() {
  return {
    pageContext: {
      pageProps: {
        // 预渲染时传递给页面组件的属性
      }
    }
  };
}

export default function Features() {
  const setActiveFeature = (featureId: string) => {
    // 可以留空或实现特定功能
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header setActiveFeature={setActiveFeature} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">产品功能</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full"></div>
        </div>
        
        <FeaturesSection />
        
        {/* 产品功能详细介绍内容 */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#f2f3ff] rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">全面的会话管理解决方案</h2>
            <p className="text-gray-700 mb-6">
              企小码提供完整的企业会话存档与管理解决方案，帮助企业合规经营，提升客户服务质量，降低运营风险。
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fa-solid fa-check-circle text-purple-500 mt-1 mr-3"></i>
                <span>实时存档所有员工与客户的沟通记录</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-check-circle text-purple-500 mt-1 mr-3"></i>
                <span>智能风险识别与预警系统</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-check-circle text-purple-500 mt-1 mr-3"></i>
                <span>AI驱动的对话分析与洞察</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-check-circle text-purple-500 mt-1 mr-3"></i>
                <span>完善的权限管理与数据安全保障</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Enterprise%20chat%20management%20dashboard%2C%20professional%20UI%2C%20purple%20theme&sign=bcdc8fcf8806bda8ef1c5882d9447209" 
              alt="企小码产品功能展示" 
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">为什么选择企小码？</h3>
              <p className="text-gray-700 mb-4">
                10年行业深耕经验，服务超过1000家企业客户，获得市场广泛认可。
              </p>
              <button className="mt-4 px-6 py-3 bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                预约演示
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
      <FloatingContact />
    </div>
  );
}