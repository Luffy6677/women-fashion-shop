import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, Mail, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

type AuthMode = 'login' | 'register' | 'forgot';
type LoginMethod = 'email' | 'phone';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useStore();
  
  const [mode, setMode] = useState<AuthMode>('login');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    name: '',
    verificationCode: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // 获取重定向路径
  const from = (location.state as any)?.from?.pathname || '/';
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (mode === 'register' && !formData.name.trim()) {
      newErrors.name = '请输入姓名';
    }
    
    if (loginMethod === 'email') {
      if (!formData.email.trim()) {
        newErrors.email = '请输入邮箱';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = '邮箱格式不正确';
      }
    } else {
      if (!formData.phone.trim()) {
        newErrors.phone = '请输入手机号';
      } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone = '手机号格式不正确';
      }
    }
    
    if (mode !== 'forgot') {
      if (!formData.password.trim()) {
        newErrors.password = '请输入密码';
      } else if (formData.password.length < 6) {
        newErrors.password = '密码至少6位';
      }
      
      if (mode === 'register') {
        if (!formData.confirmPassword.trim()) {
          newErrors.confirmPassword = '请确认密码';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = '两次密码不一致';
        }
      }
    }
    
    if (loginMethod === 'phone' && (mode === 'register' || mode === 'forgot')) {
      if (!formData.verificationCode.trim()) {
        newErrors.verificationCode = '请输入验证码';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      if (mode === 'login') {
        const success = await login(
          loginMethod === 'email' ? formData.email : formData.phone,
          formData.password
        );
        
        if (success) {
          toast.success('登录成功');
          navigate(from, { replace: true });
        } else {
          toast.error('用户名或密码错误');
        }
      } else if (mode === 'register') {
        const success = await register({
          name: formData.name,
          email: loginMethod === 'email' ? formData.email : '',
          phone: loginMethod === 'phone' ? formData.phone : '',
          password: formData.password
        });
        
        if (success) {
          toast.success('注册成功');
          navigate(from, { replace: true });
        } else {
          toast.error('注册失败，请重试');
        }
      } else if (mode === 'forgot') {
        // 模拟找回密码
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('重置密码邮件已发送');
        setMode('login');
      }
    } catch (error) {
      toast.error('操作失败，请重试');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSocialLogin = (provider: 'wechat' | 'alipay' | 'qq') => {
    // 模拟第三方登录
    toast.info(`${provider === 'wechat' ? '微信' : provider === 'alipay' ? '支付宝' : 'QQ'}登录功能开发中`);
  };
  
  const sendVerificationCode = () => {
    if (!formData.phone.trim() || !/^1[3-9]\d{9}$/.test(formData.phone)) {
      toast.error('请输入正确的手机号');
      return;
    }
    
    // 模拟发送验证码
    toast.success('验证码已发送');
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {mode === 'login' ? '登录' : mode === 'register' ? '注册' : '找回密码'}
          </h1>
        </div>
      </div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {/* Login Method Toggle */}
          {mode !== 'forgot' && (
            <div className="mb-6">
              <div className="flex rounded-lg bg-gray-100 p-1">
                <button
                  onClick={() => setLoginMethod('email')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                    loginMethod === 'email'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  邮箱
                </button>
                <button
                  onClick={() => setLoginMethod('phone')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                    loginMethod === 'phone'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Smartphone className="h-4 w-4" />
                  手机
                </button>
              </div>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field (Register only) */}
            {mode === 'register' && (
              <Input
                label="姓名"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
                placeholder="请输入您的姓名"
              />
            )}
            
            {/* Email/Phone Field */}
            {loginMethod === 'email' ? (
              <Input
                label="邮箱"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={errors.email}
                placeholder="请输入邮箱地址"
              />
            ) : (
              <Input
                label="手机号"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                error={errors.phone}
                placeholder="请输入手机号"
              />
            )}
            
            {/* Verification Code (Phone + Register/Forgot) */}
            {loginMethod === 'phone' && (mode === 'register' || mode === 'forgot') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  验证码
                </label>
                <div className="flex gap-3">
                  <Input
                    type="text"
                    value={formData.verificationCode}
                    onChange={(e) => setFormData({ ...formData, verificationCode: e.target.value })}
                    error={errors.verificationCode}
                    placeholder="请输入验证码"
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={sendVerificationCode}
                    className="whitespace-nowrap"
                  >
                    发送验证码
                  </Button>
                </div>
              </div>
            )}
            
            {/* Password Field */}
            {mode !== 'forgot' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  密码
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    error={errors.password}
                    placeholder="请输入密码"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            )}
            
            {/* Confirm Password (Register only) */}
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  确认密码
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    error={errors.confirmPassword}
                    placeholder="请再次输入密码"
                  />
                </div>
              </div>
            )}
            
            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? '处理中...' : (
                mode === 'login' ? '登录' : mode === 'register' ? '注册' : '重置密码'
              )}
            </Button>
          </form>
          
          {/* Mode Switch */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm">
              {mode === 'login' && (
                <>
                  <button
                    onClick={() => setMode('forgot')}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    忘记密码？
                  </button>
                  <button
                    onClick={() => setMode('register')}
                    className="text-black hover:text-gray-700 font-medium transition-colors"
                  >
                    立即注册
                  </button>
                </>
              )}
              
              {mode === 'register' && (
                <div className="w-full text-center">
                  <span className="text-gray-600">已有账号？</span>
                  <button
                    onClick={() => setMode('login')}
                    className="ml-1 text-black hover:text-gray-700 font-medium transition-colors"
                  >
                    立即登录
                  </button>
                </div>
              )}
              
              {mode === 'forgot' && (
                <div className="w-full text-center">
                  <button
                    onClick={() => setMode('login')}
                    className="text-black hover:text-gray-700 font-medium transition-colors"
                  >
                    返回登录
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Social Login */}
          {mode === 'login' && (
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">或</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleSocialLogin('wechat')}
                  className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-green-500">微信</span>
                </button>
                
                <button
                  onClick={() => handleSocialLogin('alipay')}
                  className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-blue-500">支付宝</span>
                </button>
                
                <button
                  onClick={() => handleSocialLogin('qq')}
                  className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-blue-600">QQ</span>
                </button>
              </div>
            </div>
          )}
          
          {/* Terms */}
          {mode === 'register' && (
            <div className="mt-6">
              <p className="text-xs text-gray-500 text-center">
                注册即表示您同意我们的
                <a href="#" className="text-black hover:text-gray-700 underline">服务条款</a>
                和
                <a href="#" className="text-black hover:text-gray-700 underline">隐私政策</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}