import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const FeaturesSection = ({ activeFeatureId }: { activeFeatureId?: string | null }) => {
  // 功能特性数据
  const features = [
    { 
      id: "archive",
      name: "会话存档", 
      icon: "fa-file-alt", 
      color: "text-blue-500 bg-blue-100",
      title: "实时查看，掌握全局企业会话",
      description: [
        "聊天存储无盲区，撤回、删除消息均留痕",
        "多视角会话查看，消息、文件支持导出/下载/分享",
        "移动功能适配，会话管理更便捷"
      ],
      imageUrl: "https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250805130851.png"
    },
    { 
      id: "audit",
      name: "风险审计", 
      icon: "fa-shield-alt", 
      color: "text-red-500 bg-red-100",
      title: "智能风险识别，防范合规风险",
      description: [
        "敏感词实时监控，自动识别风险对话",
        "自定义风险规则，满足企业个性化需求",
        "风险处理流程化，提高团队响应效率"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Risk%20audit%20dashboard%2C%20security%20monitoring%20interface%2C%20red%20theme%2C%20professional%20UI&sign=2b43db4f6e4305c7e671023023ed7ebe"
    },
    { 
      id: "timeout",
      name: "超时提醒", 
      icon: "fa-bell", 
      color: "text-yellow-500 bg-yellow-100",
      title: "智能超时预警，提升响应效率",
      description: [
        "自定义超时规则，覆盖各类业务场景",
        "多渠道提醒方式，确保及时响应",
        "超时数据分析，优化团队服务质量"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Notification%20system%20interface%2C%20alert%20management%2C%20yellow%20theme%2C%20professional%20UI&sign=b9c4a3c57f2d7a23c22294295f0302c0"
    },
    { 
      id: "inheritance",
      name: "记录继承", 
      icon: "fa-sync-alt", 
      color: "text-green-500 bg-green-100",
      title: "无缝会话交接，确保服务连续性",
      description: [
        "会话上下文完整继承，无需重复沟通",
        "历史记录一键查看，快速了解客户情况",
        "团队协作更高效，提升客户满意度"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Session%20handover%20interface%2C%20team%20collaboration%2C%20green%20theme%2C%20professional%20UI&sign=50450f8810294a11f0a32634eddff35f"
    },
    { 
      id: "ai",
      name: "AI助理", 
      icon: "fa-robot", 
      color: "text-purple-500 bg-purple-100",
      title: "智能辅助工具，提升工作效率",
      description: [
        "智能回复建议，快速响应客户问题",
        "对话摘要自动生成，节省总结时间",
        "知识库智能检索，精准匹配答案"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20assistant%20interface%2C%20smart%20reply%20system%2C%20purple%20theme%2C%20professional%20UI&sign=4b64c322aed5a77fc5c8e720c7bc3109"
    },
    { 
      id: "recommendation",
      name: "话术推荐", 
      icon: "fa-comment-dots", 
      color: "text-blue-400 bg-blue-100",
      title: "智能话术推荐，规范沟通表达",
      description: [
        "场景化话术模板，一键调用提升效率",
        "企业知识库整合，确保信息准确性",
        "沟通技巧实时提示，提升转化率"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Communication%20template%20interface%2C%20%E8%AF%9D%E6%9C%AF%E6%8E%A8%E8%8D%90%2C%20blue%20theme%2C%20professional%20UI&sign=ef0cc26f2c47266a95d7ac6f149f66c3"
    },
    { 
      id: "tag",
      name: "智能标签", 
      icon: "fa-tags", 
      color: "text-purple-400 bg-purple-100",
      title: "自动标签分类，精准用户画像",
      description: [
        "对话内容智能分析，自动生成标签",
        "多维度标签体系，构建完整用户画像",
        "标签数据分析，驱动精准营销决策"
      ],
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Smart%20tagging%20system%2C%20user%20profile%20management%2C%20purple%20theme%2C%20professional%20UI&sign=0eb7a69496443558833d61d3fb22fff2"
    },
  ];
  
  // 状态管理
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // 根据activeFeatureId设置当前标签
  useEffect(() => {
    if (activeFeatureId) {
      const index = features.findIndex(feature => feature.id === activeFeatureId);
      if (index !== -1) {
        setCurrentIndex(index);
      }
    }
  }, [activeFeatureId]);
  
  // 跳转到指定标签
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* 主标题 */}
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              企小码 构建AI时代会话管理新范式
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#9d75df] to-[#4678fe] mx-auto rounded-full"></div>
        </div>

         {/* 功能图标区域 */}
         <div className="mb-12">
           <div className="bg-gray-100/50 rounded-xl p-6 flex justify-center">
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 w-full max-w-5xl">
               {features.map((feature, index) => (
                 <button
                   key={feature.id}
                   onClick={() => goToSlide(index)}
                   className={`flex flex-col items-center transition-all duration-300 ${
                     currentIndex === index 
                       ? 'scale-110' 
                       : 'hover:scale-105'
                   }`}
                   aria-label={`查看${feature.name}功能`}
                 >
                   <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                     currentIndex === index 
                       ? 'ring-4 ring-purple-200' 
                       : ''
                   } ${feature.color}`}>
                     <i className={`fa-solid ${feature.icon} text-xl`}></i>
                   </div>
                   <span className={`mt-2 text-sm font-medium ${
                     currentIndex === index 
                       ? 'text-purple-600' 
                       : 'text-gray-700'
                   }`}>{feature.name}</span>
                 </button>
               ))}
             </div>
           </div>
         </div>

         {/* 内容区域 - 左右滑动效果 */}
         <div className="bg-[#f2f3ff] rounded-2xl p-8 md:p-12 overflow-hidden">
           {/* 滑动容器 */}
             <div className="relative overflow-hidden px-4">
             {/* 所有内容项容器 */}
              <div 
                className="flex transition-transform duration-500 ease-out -mx-4"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
             >
               {/* 单个内容项 - 每个占满容器宽度 */}
               {features.map((feature) => (
                    <div key={feature.id} className="min-w-full px-4">
                   <div className="flex flex-col lg:flex-row items-center">
                     {/* 左侧文字内容 */}
                     <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
                       <h3 className="text-2xl font-bold text-gray-900 mb-6">{feature.title}</h3>
                       <ul className="space-y-4">
                         {feature.description.map((item, index) => (
                           <li key={index} className="flex items-start">
                             <i className="fa-solid fa-check-circle text-purple-500 mt-1 mr-3"></i>
                             <span className="text-gray-700">{item}</span>
                           </li>
                         ))}
                       </ul>
                     </div>
                     
                     {/* 右侧图片 */}
                     <div className="lg:w-1/2">
                        <div className="bg-white p-4 rounded-xl shadow-lg transform transition-transform hover:scale-[1.02] duration-300 overflow-hidden">
                         <img 
                           src={feature.imageUrl} 
                           alt={feature.name} 
                           className="rounded-lg w-full h-auto object-cover"
                         />
                       </div>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
         </div>
      </div>
    </section>
  );
};

export default FeaturesSection;