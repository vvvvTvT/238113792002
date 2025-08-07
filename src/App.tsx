import { Routes, Route, useLocation } from "react-router-dom";
import Home from "@/pages/Home";
import Features from "@/pages/Features";
import CustomerCases from "@/pages/CustomerCases";
import Pricing from "@/pages/Pricing";
import { useState, useEffect } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  
  // 处理客户端水合后的状态恢复
  useEffect(() => {
    // 从预渲染数据中恢复状态（如果有）
    const preloadedState = window.__PRELOADED_STATE__;
    if (preloadedState) {
      setIsAuthenticated(preloadedState.isAuthenticated);
      // 删除预加载状态，避免重复使用
      delete window.__PRELOADED_STATE__;
    }
  }, []);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/customer-cases" element={<CustomerCases />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
    </Routes>
    </AuthContext.Provider>
  );
}
