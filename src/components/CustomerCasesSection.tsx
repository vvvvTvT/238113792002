import React from 'react';
import { cn } from '@/lib/utils';

// 客户案例数据类型定义
interface CustomerCase {
  id: number;
  companyName: string;
  logoUrl: string;
  description: string;
  solution: string;
}

const CustomerCasesSection: React.FC = () => {
  // 客户案例数据
  const customerCases: CustomerCase[] = [
    {
      id: 1,
      companyName: "益丰大药房",
       logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115308.png",
      description: "每日面对大量客户用药咨询、健康需求等对话。但传统客服信息分散，数据丢失，影响售后服务质量与客户满意度。",
      solution: "通过企小码对话存档实现实时存档，自动存储文字、图片、语音等沟通内容，支持按客户、商品、时间等多维度检索。"
    },
    {
      id: 2,
      companyName: "富海集团",
  logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115405.png",
      description: "企业团队庞大，总部无法监管各部门业务情况。企业微信聊天记录碎片化，员工离职后，客户信息无法有效对接。",
      solution: "设置不同权限层级使企业高管可实时监管客户沟通情况，精准掌握业务动态。聊天记录永久保存，员工离职后可无缝交接。"
    },
    {
      id: 3,
  companyName: "深圳地铁",
  logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115634.png",
      description: "公司管理着庞大的物业面积，需要对进驻商户、物业服务的过程中，需要确保沟通的透明度和安全性。",
      solution: "利用企小码监管、管理人员可以实时查看聊天内容，及时了解沟通中的潜在不足，针对性地进行改进。"
    },
    {
      id: 4,
      companyName: "泓德基金",
  logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115743.png",
      description: "金融企业日常沟通涉及到内部资讯、敏感信息较多，需对沟通内容及人员权限需要全面留痕监督，对信息流转的便捷性及项目进展需要追踪。",
      solution: "通过企小码对话存档为基金团队提供全天候沟通监管，公司领导随时查看员工沟通记录，在任何地点，可快速了解沟通情况。"
    },
    {
      id: 5,
      companyName: "中国银河证券",
       logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115845.png",
      description: "金融机构是高流动性人才和高风险管控的组织，需对海量且实时的沟通内容、企业营销业务人员的沟通质量、监管留痕等行为进行监管。",
      solution: "通过企小码对话存档存储聊天无死角，先进行预警，总结违规案例，加强培训学习，导出优秀沟通过程，可形成规范的沟通模板供参考使用。"
    },
    {
      id: 6,
      companyName: "三井化学",
       logoUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250806115949.png",
      description: "总部在深圳，在深圳安排协调、教学效果追踪与信息核对环节耗费大量人力时间，沟通效率低下。学习讨论记录、课程文件、补充资料等都散落在各群。",
      solution: "精准定位沟通问题，协助精准需求分析，快速捕捉有效沟通信息，协助核心需求分析，精准定位沟通问题与协助核心需求。"
    }
  ];

  return (
    <section id="customer-cases" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            10年行业深耕经验，领军品牌的信赖
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full"></div>
        </div>
        
        {/* 客户案例网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customerCases.map((customer) => (
            <div 
              key={customer.id} 
              className="bg-[#f9fafb] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* 公司图片 */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={customer.logoUrl} 
                  alt={customer.companyName}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              
              {/* 公司信息 */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{customer.companyName}</h3>
                
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">客户痛点：</h4>
                    <p className="text-sm">{customer.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">解决方案：</h4>
                    <p className="text-sm">{customer.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerCasesSection;