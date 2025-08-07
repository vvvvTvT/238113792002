import React from 'react';
import { cn } from '@/lib/utils';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 主要链接区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* 产品功能 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">产品功能</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">会话存档</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">风险审计</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">超时提醒</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">记录继承</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">AI助理</a></li>
               <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">话术推荐</a></li>
               <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">智能标签</a></li>
            </ul>
          </div>

          {/* 解决方案 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">解决方案</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">金融行业</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">零售行业</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">医疗行业</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">制造业</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">企业服务</a></li>
            </ul>
          </div>

          {/* 关于我们 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">关于我们</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">公司简介</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">客户案例</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">加入我们</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">新闻中心</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">联系我们</a></li>
            </ul>
          </div>

          {/* 资源中心 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">资源中心</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">帮助中心</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">产品文档</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">视频教程</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">常见问题</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">API文档</a></li>
            </ul>
          </div>

          {/* 法律与合规 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">法律与合规</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">服务协议</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">隐私政策</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">安全合规</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">数据处理</a></li>
            </ul>
          </div>

          {/* 联系我们 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="text-sm text-gray-600">400-123-4567</li>
              <li><a href="mailto:contact@qixiaoma.com" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">contact@qixiaoma.com</a></li>
              <li className="text-sm text-gray-600">工作日 9:00-18:00</li>
            </ul>
            
            {/* 社交媒体图标 */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">
                <i class="fa-brands fa-weixin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">
                <i class="fa-brands fa-weibo text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">
                <i class="fa-brands fa-github text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">
                <i class="fa-brands fa-linkedin text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <img 
              src="https://lf-code-agent.coze.cn/obj/x-ai-cn/238113792002/attachment/图片_20250728100345.png" 
              alt="企小码 Logo" 
              className="h-8 mr-2"
            />
            <span className="text-sm text-gray-500">© 2025 企小码科技有限公司</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
            <a href="#" className="hover:text-purple-600 transition-colors">京ICP备12345678号</a>
            <a href="#" className="hover:text-purple-600 transition-colors">京公网安备11010802029085号</a>
            <a href="#" className="hover:text-purple-600 transition-colors">增值电信业务经营许可证</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;