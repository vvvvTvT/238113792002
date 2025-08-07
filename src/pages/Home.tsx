import { useState, useRef, useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import CustomerCasesSection from '@/components/CustomerCasesSection';
import PricingSection from '@/components/PricingSection';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

// 预渲染数据获取函数
export async function prerender() {
  // 这里可以添加需要在预渲染时获取的数据
  return {
    pageContext: {
      pageProps: {
        // 传递给页面组件的属性
        initialBannerState: true
      }
    }
  };
}

export default function Home({ initialBannerState = true }) {
  const [showBanner, setShowBanner] = useState(initialBannerState);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [activeNavItem, setActiveNavItem] = useState('features');
  const sectionsRef = useRef<{
    features?: HTMLElement;
    'customer-cases'?: HTMLElement;
    pricing?: HTMLElement;
  }>({});
  
  // 处理滚动事件，更新活动导航项
  useEffect(() => {
    const handleScroll = () => {
      // 获取各区域元素
      const featuresSection = document.getElementById('features');
      const customerCasesSection = document.getElementById('customer-cases');
      const pricingSection = document.getElementById('pricing');
      
      if (!featuresSection || !customerCasesSection || !pricingSection) return;
      
      // 获取各区域位置信息
      const featuresRect = featuresSection.getBoundingClientRect();
      const casesRect = customerCasesSection.getBoundingClientRect();
      const pricingRect = pricingSection.getBoundingClientRect();
      
      // 视口高度
      const viewportHeight = window.innerHeight;
      
      // 计算各区域可见比例（相对于视口）
      const calculateVisibility = (rect: DOMRect) => {
        // 区域顶部和底部相对于视口的位置
        const top = Math.max(0, Math.min(rect.top, viewportHeight));
        const bottom = Math.max(0, Math.min(rect.bottom, viewportHeight));
        
        // 可见高度占区域总高度的比例
        return (bottom - top) / rect.height;
      };
      
      // 计算各区域可见度
      const featuresVisibility = calculateVisibility(featuresRect);
      const casesVisibility = calculateVisibility(casesRect);
      const pricingVisibility = calculateVisibility(pricingRect);
      
      // 找出可见度最高的区域
      const visibilityMap = {
        'features': featuresVisibility,
        'customer-cases': casesVisibility,
        'pricing': pricingVisibility
      };
      
      // 找出可见度最高的区域ID
      let currentSectionId = activeNavItem;
      let maxVisibility = 0;
      
      for (const [id, visibility] of Object.entries(visibilityMap)) {
        if (visibility > maxVisibility) {
          maxVisibility = visibility;
          currentSectionId = id;
        }
      }
      
      // 只有当可见度超过20%时才更新，避免快速滚动时的闪烁
      if (maxVisibility > 0.2 && currentSectionId !== activeNavItem) {
        setActiveNavItem(currentSectionId);
      }
    };
    
    // 添加滚动监听
    window.addEventListener('scroll', handleScroll);
    // 初始加载时触发一次
    handleScroll();
    
    // 清理函数
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeNavItem]);
  
  return (
    <div className="min-h-screen bg-white">
      <Header setActiveFeature={setActiveFeature} />
      <HeroSection />
  {/* 胶囊型导航块 */}
    <div className="sticky top-20 z-40 mx-auto max-w-4xl mb-8 mt-8">
    <div className="bg-white/80 backdrop-blur-md rounded-full shadow-md px-6 py-3 flex justify-center space-x-2">
       <button 
         onClick={() => {
           const element = document.getElementById('features');
           if (element) {
             // 计算偏移位置，导航栏高度约60px，额外增加20px间距
             const offset = 80;
             const elementPosition = element.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - offset;
             
             window.scrollTo({
               top: offsetPosition,
               behavior: 'smooth'
             });
           }
           setActiveNavItem('features');
         }}
         className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
           activeNavItem === 'features' 
             ? 'bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white shadow-md' 
             : 'text-gray-700 hover:bg-gray-100'
         }`}
       >
         产品功能
       </button>
       <button 
         onClick={() => {
           const element = document.getElementById('customer-cases');
           if (element) {
             // 计算偏移位置，导航栏高度约60px，额外增加20px间距
             const offset = 80;
             const elementPosition = element.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - offset;
             
             window.scrollTo({
               top: offsetPosition,
               behavior: 'smooth'
             });
           }
           setActiveNavItem('customer-cases');
         }}
         className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
           activeNavItem === 'customer-cases' 
             ? 'bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white shadow-md' 
             : 'text-gray-700 hover:bg-gray-100'
         }`}
       >
         客户案例
       </button>
       <button 
         onClick={() => {
           const element = document.getElementById('pricing');
           if (element) {
             // 计算偏移位置，导航栏高度约60px，额外增加20px间距
             const offset = 80;
             const elementPosition = element.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - offset;
             
             window.scrollTo({
               top: offsetPosition,
               behavior: 'smooth'
             });
           }
           setActiveNavItem('pricing');
         }}
         className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
           activeNavItem === 'pricing' 
             ? 'bg-gradient-to-r from-[#9d75df] to-[#4678fe] text-white shadow-md' 
             : 'text-gray-700 hover:bg-gray-100'
         }`}
       >
         定价方案
       </button>
    </div>
  </div>
   
    <FeaturesSection id="features" activeFeatureId={activeFeature} ref={el => sectionsRef.current.features = el} />
        <CustomerCasesSection id="customer-cases" ref={el => sectionsRef.current['customer-cases'] = el} />
        <PricingSection id="pricing" ref={el => sectionsRef.current.pricing = el} />
       <Footer />
     {/* Bottom banner */}
    {showBanner && (
      <div className="share-banner-ppt fixed h-[100px] w-screen bottom-0 left-0 flex items-center md:justify-center justify-between z-50 px-4 bg-gradient-to-r from-[#9d75df] to-[#4678fe]">
        <img className="h-[120px] self-end md:block hidden" src="https://lf-coze-web-cdn.coze.cn/obj/coze-web-cn/coze-space/static/image/web-three.8ed32ee3.png" alt="Banner illustration" />
        
        <div className="share-banner-text font-semibold md:text-3xl md:w-[600px] text-white">
          企小码SaaS V2.5.2版本正式发布！
        </div>
        
        <div className="md:flex hidden gap-2">
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-sm px-4 py-1 h-9 bg-white text-[#1975ff] hover:shadow-lg transition-all duration-300">
            查看详情
          </button>
          <a href="https://open.work.weixin.qq.com/3rdapp/install?suite_id=wwa674cdf3ea9ab88c&redirect_uri=https%3A%2F%2Fqxm.huihuacundang.com&pre_auth_code=EQiKpIg25-3Egmql789ZMXI6rgvChpGsRFzuHscwM-JHzFR7PgTEA1Ponnl7DudR&state=319782222" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-sm px-4 py-1 h-9 border border-white text-white hover:bg-white/10 transition-all duration-300">
            安装到企业微信
          </a>
        </div>
        
        <div className="md:hidden flex">
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-[12px] px-4 py-1 h-9 bg-white text-[#1975ff] hover:bg-opacity-90 transition-all duration-300">
            App 打开
          </button>
        </div>
        
        <button 
          className="absolute right-8 md:top-2 top-0 text-white hover:text-gray-200 transition-colors"
          onClick={() => setShowBanner(false)}
          aria-label="Close banner"
        >
          <i className="fa-solid fa-times"></i>
        </button>
      </div>
      )}
      <FloatingContact />
    </div>
  );
}