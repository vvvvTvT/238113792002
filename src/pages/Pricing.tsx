import React from 'react';
import Header from '@/components/Header';
import PricingSection from '@/components/PricingSection';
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

export default function Pricing() {
  const setActiveFeature = () => {
    // 空函数，仅为满足Header组件的props要求
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header setActiveFeature={setActiveFeature} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">定价方案</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-700 max-w-3xl mx-auto">
            灵活的定价方案，满足不同规模企业的需求
          </p>
        </div>
        
        <PricingSection />
        
        {/* 常见问题区域 */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">常见问题</h2>
          
          <div className="space-y-6">
            <div className="bg-[#f9fafb] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">如何选择适合我们企业的方案？</h3>
              <p className="text-gray-700">
                我们的顾问会根据您企业的规模、行业特点和具体需求，为您推荐最适合的解决方案。建议您先联系我们进行需求评估，我们将为您提供量身定制的建议。
              </p>
            </div>
            
            <div className="bg-[#f9fafb] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">是否提供免费试用？</h3>
              <p className="text-gray-700">
                是的，我们提供14天免费试用，您可以体验所有功能。试用期间我们会提供必要的技术支持，帮助您快速掌握系统使用。
              </p>
            </div>
            
            <div className="bg-[#f9fafb] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">如何进行付费和续约？</h3>
              <p className="text-gray-700">
                我们支持银行转账、支付宝、微信等多种支付方式。系统会在服务到期前30天提醒您续约，您可以选择自动续约或手动续约。
              </p>
            </div>
            
            <div className="bg-[#f9fafb] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">是否提供技术支持服务？</h3>
              <p className="text-gray-700">
                所有方案均包含基础技术支持，企业版和私有化部署提供7×24小时专属技术支持服务，确保系统稳定运行。
              </p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-6">还有其他问题？我们的专家团队随时为您提供帮助</p>
            <button className="px-8 py-3 bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
              联系销售顾问
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
      <FloatingContact />
    </div>
  );
}