import React from 'react';
import { cn } from '@/lib/utils';

// Pricing plan type definition
interface PricingPlan {
  id: number;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  isRecommended?: boolean;
  ctaText: string;
}

const PricingSection: React.FC = () => {
  // Pricing plans data
  const pricingPlans: PricingPlan[] = [
    {
      id: 1,
      name: "服务版",
      price: "¥450",
      period: "起/年",
      description: "内部、外部聊天记录存档",
      features: [
        "员工会话内容实时存档",
        "员工、客户、群聊消息存档",
        "3人起购"
      ],
      ctaText: "购买咨询"
    },
    {
      id: 2,
      name: "企业版",
      price: "¥650",
      period: "起/年",
      description: "含语音/视频通话录音获取",
      features: [
        "支持服务版所有功能",
        "额外支持语音通话记录存档",
        "额外支持视频通话记录存档"
      ],
      isRecommended: true,
      ctaText: "购买咨询"
    },
    {
      id: 3,
      name: "私有化",
      price: "¥30000",
      period: "/套",
      description: "满足大型企业的高安全高性能需求",
      features: [
        "支持本地和云端私有部署",
        "多重安全保障",
        "省心运维体验"
      ],
      ctaText: "联系顾问"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-[#f9f9ff]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            免费试用深度体验，付费实现更大价值
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full mt-6"></div>
        </div>
        
        {/* Pricing plans */}
         <div className="w-full">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={cn(
                    "bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-300 flex flex-col h-full relative",
                     plan.isRecommended 
                        ? "border border-gray-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300" 
                       : "border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-300"
                 )}
              >
                {/* Plan header */}
                   <div className={cn(
                     "p-8 text-white",
                      "bg-gradient-to-r from-[#9d75df] to-[#4678fe]"
                   )}>
 
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                   <div className="flex items-baseline mb-4">
                       <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period && <span className="ml-1 text-white/80">{plan.period}</span>}
                   </div>
                   <p className={cn(
                     "text-sm",
                    "text-white/80")}>
                    {plan.description}
                   </p>
                 </div>
                
                {/* Plan features */}
                <div className="p-6 flex-grow">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                         <span className="text-gray-700 text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* CTA button */}
                <div className="p-6 pt-0 mt-auto">
                    <button className={cn(
                      "w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300",
                      "bg-white text-[#1975ff] font-semibold rounded-lg border border-[#1975ff] hover:shadow-lg transition-all duration-300"
                    )}>
                     {plan.ctaText}
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Version details section */}
         <div className="mt-24 w-full">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900">各版本明细</h3>
          </div>
          
           <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                       <th className="px-6 py-4 text-left text-base font-semibold text-gray-700 w-1/4">功能</th>
                        <th className="px-6 py-4 text-center text-base font-semibold text-gray-900">服务版</th>
                        <th className="px-6 py-4 text-center text-base font-semibold text-gray-900">企业版</th>
                        <th className="px-6 py-4 text-center text-base font-semibold text-gray-900">私有化</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">内部、外部聊天记录存档</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">风险控制监管</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">超时回复提醒</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">聊天记录继承</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">系统权限功能管理</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">多重安全保障</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
										<tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">聊天记录保存时长</td>
                      <td className="px-6 py-4 text-center">两年</td>
                      <td className="px-6 py-4 text-center">两年</td>
                      <td className="px-6 py-4 text-center">永久</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">语音通话记录存档</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">视频通话记录存档</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">本地私有部署</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                       <td className="px-6 py-4 text-base text-gray-900">云端私有部署</td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-times text-red-400"></i></td>
                      <td className="px-6 py-4 text-center"><i className="fa-solid fa-check text-green-500"></i></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;