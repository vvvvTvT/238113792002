import React from 'react';
import Header from '@/components/Header';
import CustomerCasesSection from '@/components/CustomerCasesSection';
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

export default function CustomerCases() {
  const setActiveFeature = () => {
    // 空函数，仅为满足Header组件的props要求
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header setActiveFeature={setActiveFeature} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">客户案例</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-700 max-w-3xl mx-auto">
            了解各行业领先企业如何通过企小码提升沟通效率与合规管理水平
          </p>
        </div>
        
        <CustomerCasesSection />
        
        {/* 案例研究详情区域 */}
        <div className="mt-24 bg-[#f2f3ff] rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">成功案例深度解析</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">益丰大药房：提升客户服务质量的转型之旅</h3>
              <p className="text-gray-700 mb-6">
                益丰大药房每日面对大量客户用药咨询和健康需求，传统客服系统存在信息分散、数据丢失等问题，严重影响售后服务质量与客户满意度。
              </p>
              <h4 className="font-medium text-gray-900 mb-2">实施企小码后的改变：</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <span>客户咨询响应时间缩短40%</span>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <span>客户满意度提升25%</span>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <span>服务质量监管效率提升60%</span>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <span>员工培训周期缩短30%</span>
                </li>
              </ul>
              <button className="mt-8 px-6 py-3 bg-white text-[#1975ff] font-semibold rounded-lg border border-[#e1e7ff] hover:shadow-lg transition-all duration-300">
                查看完整案例
              </button>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-lg">
              <img 
                src="https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115308.png" 
                alt="益丰大药房案例"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
      <FloatingContact />
    </div>
  );
}