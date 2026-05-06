"use client";

import { useState, useEffect } from "react";
import { 
  Sparkles, 
  Copy, 
  Check, 
  Image as ImageIcon, 
  Upload, 
  History, 
  Rocket, 
  Zap,
  ChevronRight,
  Info
} from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [images, setImages] = useState<{ product?: string; model?: string }>({});
  const [formData, setFormData] = useState({
    product_name: "",
    product_type: "mỹ phẩm",
    key_benefit: "",
    pain_point: "",
    target_customer: "",
    platform: "Facebook Feed",
    style_preference: "luxury",
    context_usage: "",
    before_after: false,
    emotion: "confident"
  });
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [provider, setProvider] = useState<'gemini' | 'deepseek'>('gemini');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const saved = localStorage.getItem("prompt_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'product' | 'model') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => ({ ...prev, [type]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!formData.product_name || !formData.key_benefit) {
      alert("Vui lòng điền các thông tin bắt buộc!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData, images, provider })
      });
      const data = await res.json();
      setResult(data);
      
      const newHistory = [data, ...history].slice(0, 10);
      setHistory(newHistory);
      localStorage.setItem("prompt_history", JSON.stringify(newHistory));
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi tạo prompt.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleExampleClick = (example: any) => {
    setFormData({
      ...formData,
      product_name: example.name,
      product_type: example.type,
      key_benefit: example.benefit,
      pain_point: example.pain,
      platform: example.platform,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyAll = () => {
    if (!result) return;
    const text = `HOOK STRATEGY: ${result.hookStrategy.type}\n${result.hookStrategy.reason}\n\nPROMPT:\n${result.prompt}\n\nNEGATIVE PROMPT:\n${result.negativePrompt}`;
    navigator.clipboard.writeText(text);
    setCopied('all');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-12 pb-24">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center gap-4 py-8">
        <div className="flex items-center gap-3">
          <div className="p-3 violet-gradient rounded-2xl animate-float">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Prompt <span className="gold-text">Ads Master</span></h1>
            <p className="text-slate-400 text-sm">Chuyển đổi ý tưởng thành prompt quảng cáo triệu đô</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-4">
          <div className="flex items-center p-1 bg-black/40 border border-white/5 rounded-xl">
            <button 
              onClick={() => setProvider('gemini')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${provider === 'gemini' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              GEMINI 2.0
            </button>
            <button 
              onClick={() => showToast("Deepseek sẽ khả dụng trong bản MVP chính thức!")}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${provider === 'deepseek' ? 'bg-violet-600 text-white' : 'text-slate-700 cursor-not-allowed'}`}
            >
              DEEPSEEK
            </button>
          </div>
          <button className="px-4 py-2 rounded-full glass-card text-sm flex items-center gap-2 hover:bg-white/10 transition-colors">
            <History className="w-4 h-4" /> Lịch sử
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Tạo Prompt Ảnh Quảng Cáo <br /> 
          <span className="gold-text">Chỉ Trong 15 Giây</span>
        </h2>
        <p className="text-slate-400 text-lg">
          Tối ưu hóa cho ChatGPT Image, Midjourney và DALL-E. <br className="hidden md:block" />
          Áp dụng công thức tâm lý hành vi và nghệ thuật sắp đặt commercial photography.
        </p>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="glass-card p-6 md:p-8 space-y-8">
          <div className="flex items-center gap-2 pb-4 border-b border-white/5">
            <Rocket className="w-5 h-5 text-violet-400" />
            <h3 className="text-xl font-semibold">Cấu hình sản phẩm</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Tên sản phẩm *</label>
              <input 
                type="text" 
                placeholder="Ví dụ: Serum Glow X10"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 transition-colors"
                value={formData.product_name}
                onChange={(e) => setFormData({...formData, product_name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Loại sản phẩm</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 appearance-none"
                value={formData.product_type}
                onChange={(e) => setFormData({...formData, product_type: e.target.value})}
              >
                <option value="mỹ phẩm">Mỹ phẩm / Skincare</option>
                <option value="thực phẩm">Thực phẩm / TPBVSK</option>
                <option value="công nghệ">Công nghệ / App</option>
                <option value="thời trang">Thời trang / Lifestyle</option>
                <option value="tài chính">Tài chính / Bảo hiểm</option>
                <option value="y tế">Y tế / Dược phẩm</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Lợi ích chính (Key Benefit) *</label>
            <textarea 
              placeholder="Ví dụ: Da trắng sáng bật tông sau 7 ngày sử dụng"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 h-24 resize-none"
              value={formData.key_benefit}
              onChange={(e) => setFormData({...formData, key_benefit: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Nỗi đau khách hàng</label>
              <input 
                type="text" 
                placeholder="Ví dụ: Da sạm, nám, thiếu tự tin"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500"
                value={formData.pain_point}
                onChange={(e) => setFormData({...formData, pain_point: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Nền tảng (Platform)</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-violet-500 appearance-none"
                value={formData.platform}
                onChange={(e) => setFormData({...formData, platform: e.target.value})}
              >
                <option value="Facebook Feed">Facebook Feed (1:1)</option>
                <option value="TikTok/Reels">TikTok / Reels (9:16)</option>
                <option value="Instagram">Instagram Feed (4:5)</option>
                <option value="Landing Page">Landing Page (16:9)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 py-4">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="before_after"
                className="w-5 h-5 rounded border-white/10 bg-black/40 text-violet-600 focus:ring-violet-500"
                checked={formData.before_after}
                onChange={(e) => setFormData({...formData, before_after: e.target.checked})}
              />
              <label htmlFor="before_after" className="text-sm font-medium text-slate-300 cursor-pointer">
                Sử dụng Hook Before/After
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-300">Ảnh Sản phẩm</label>
              <div 
                className="relative h-32 rounded-xl border-2 border-dashed border-white/10 bg-black/20 flex flex-col items-center justify-center cursor-pointer hover:border-violet-500/50 transition-colors overflow-hidden"
                onClick={() => document.getElementById('product-upload')?.click()}
              >
                {images.product ? (
                  <img src={images.product} className="absolute inset-0 w-full h-full object-contain p-2" />
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-slate-500" />
                    <span className="text-[10px] text-slate-500 mt-2 uppercase font-bold tracking-widest">Upload</span>
                  </>
                )}
                <input id="product-upload" type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'product')} />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-300">Ảnh Người mẫu</label>
              <div 
                className="relative h-32 rounded-xl border-2 border-dashed border-white/10 bg-black/20 flex flex-col items-center justify-center cursor-pointer hover:border-violet-500/50 transition-colors overflow-hidden"
                onClick={() => document.getElementById('model-upload')?.click()}
              >
                {images.model ? (
                  <img src={images.model} className="absolute inset-0 w-full h-full object-contain p-2" />
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-slate-500" />
                    <span className="text-[10px] text-slate-500 mt-2 uppercase font-bold tracking-widest">Upload</span>
                  </>
                )}
                <input id="model-upload" type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'model')} />
              </div>
            </div>
          </div>

          <button 
            disabled={loading}
            onClick={handleGenerate}
            className="w-full py-4 rounded-2xl violet-gradient text-white font-bold text-lg shadow-xl shadow-violet-500/30 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Tạo Prompt Ngay <Sparkles className="w-5 h-5" /></>
            )}
          </button>
        </div>

        {/* Right: Output Section */}
        <div className="space-y-6">
          {!result && !loading && (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-6 opacity-60 min-h-[600px]">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                <ImageIcon className="w-10 h-10 text-slate-500" />
              </div>
              <div>
                <h4 className="text-xl font-medium">Chưa có prompt được tạo</h4>
                <p className="text-slate-500 mt-2">Điền thông tin bên trái để bắt đầu tạo kịch bản hình ảnh.</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[600px]">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-violet-500/20 border-t-violet-500 animate-spin" />
                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-violet-400 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xl font-medium">Đang "vẽ" bằng AI...</h4>
                <p className="text-slate-500 mt-2">Đang phân tích tâm lý khách hàng và áp dụng skill set.</p>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center px-2">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Kết quả tạo thành công</h4>
                <button 
                  onClick={copyAll}
                  className="text-xs flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {copied === 'all' ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                  Sao chép tất cả
                </button>
              </div>

              {/* Hook Strategy */}
              <div className="glass-card p-6 border-l-4 border-l-amber-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-amber-500/20 text-amber-500 text-[10px] font-bold rounded uppercase tracking-wider">
                    {result.hookStrategy?.type || "Strategy"}
                  </span>
                  <h4 className="text-lg font-bold">🎯 Hook Strategy</h4>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {result.hookStrategy?.reason}
                </p>
              </div>

              {/* Main Prompt */}
              <div className="glass-card p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-violet-400" /> 📸 Image Prompt
                  </h4>
                  <button 
                    onClick={() => copyToClipboard(result.prompt, 'main')}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors relative"
                  >
                    {copied === 'main' ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                  </button>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 text-slate-300 font-mono text-sm leading-relaxed italic">
                  "{result.prompt}"
                </div>
              </div>

              {/* Negative Prompt */}
              <div className="glass-card p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-bold flex items-center gap-2">
                    <Info className="w-4 h-4 text-red-400" /> ❌ Negative Prompt
                  </h4>
                  <button 
                    onClick={() => copyToClipboard(result.negativePrompt, 'neg')}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {copied === 'neg' ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                  </button>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 text-slate-400 text-xs font-mono">
                  {result.negativePrompt}
                </div>
              </div>

              {/* Why This Works */}
              <div className="glass-card p-6 bg-violet-500/5 border border-violet-500/20">
                <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-violet-300">
                  <Zap className="w-4 h-4" /> 💡 Why This Works
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {result.whyWorks}
                </p>
              </div>

              {/* Variants */}
              <div className="grid grid-cols-2 gap-4">
                {result.variants?.map((v: any, i: number) => (
                  <div key={i} className="glass-card p-4 text-xs space-y-2 group hover:border-violet-500/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-violet-400 uppercase tracking-tighter">{v.title}</span>
                      <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-slate-500 line-clamp-2">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Examples Gallery */}
      <section className="space-y-8 pt-12 border-t border-white/5">
        <div className="text-center">
          <h3 className="text-2xl font-bold">Ví dụ thực tế</h3>
          <p className="text-slate-500 mt-2">Dưới đây là các kết quả từ công thức Ads Master</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              name: "Serum Glow X10", 
              type: "mỹ phẩm", 
              benefit: "Da trắng sáng bật tông sau 7 ngày sử dụng", 
              pain: "Da sạm, nám, thiếu tự tin", 
              platform: "Facebook Feed",
              title: "Mỹ phẩm Luxury", 
              desc: "Serum glow skin với ánh sáng mềm mại", 
              img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&h=300" 
            },
            { 
              name: "Nước ép Detox Pure", 
              type: "thực phẩm", 
              benefit: "Thanh lọc cơ thể, giảm mỡ thừa tự nhiên", 
              pain: "Cảm giác nặng nề, khó tiêu", 
              platform: "TikTok/Reels",
              title: "Thực phẩm Fresh", 
              desc: "Nước ép trái cây nhiệt đới tươi mát", 
              img: "https://images.unsplash.com/photo-1613478223719-2ab80260f00c?auto=format&fit=crop&w=400&h=300" 
            },
            { 
              name: "Tai nghe Noise-X", 
              type: "công nghệ", 
              benefit: "Chống ồn chủ động, âm thanh Hi-Fi cực đỉnh", 
              pain: "Tiếng ồn văn phòng, mất tập trung", 
              platform: "Landing Page",
              title: "Tech Futuristic", 
              desc: "Tai nghe chống ồn phong cách tương lai", 
              img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&h=300" 
            },
          ].map((item, i) => (
            <div 
              key={i} 
              className="glass-card overflow-hidden group cursor-pointer"
              onClick={() => handleExampleClick(item)}
            >
              <div className="h-48 relative overflow-hidden">
                <img src={item.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h4 className="font-bold text-white">{item.title}</h4>
                  <p className="text-[10px] text-slate-300">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Ads Master Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-16">
        <div className="space-y-6">
          <h3 className="text-3xl font-bold">Tại sao chọn <span className="gold-text">Ads Master?</span></h3>
          <p className="text-slate-400">
            Chúng tôi không chỉ tạo ra prompt ngẫu nhiên. Hệ thống được huấn luyện dựa trên hàng ngàn chiến dịch quảng cáo thành công và kiến thức nhiếp ảnh thương mại chuyên sâu.
          </p>
          <ul className="space-y-4">
            {[
              { icon: <Zap className="w-5 h-5 text-amber-500" />, title: "Tốc độ cực nhanh", desc: "Tạo kịch bản hoàn chỉnh chỉ trong 10-15 giây." },
              { icon: <Sparkles className="w-5 h-5 text-violet-500" />, title: "Chuyển đổi cao", desc: "Focus vào cảm xúc và lợi ích sản phẩm thay vì chỉ mô tả hình ảnh." },
              { icon: <Rocket className="w-5 h-5 text-blue-500" />, title: "Đa nền tảng", desc: "Tự động điều chỉnh tỷ lệ khung hình cho TikTok, FB, IG." },
            ].map((feature, i) => (
              <li key={i} className="flex gap-4">
                <div className="mt-1">{feature.icon}</div>
                <div>
                  <h4 className="font-bold">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-violet-500/20 blur-3xl rounded-full" />
          <div className="relative glass-card p-8 space-y-4 animate-float">
            <div className="h-4 w-1/2 bg-white/10 rounded" />
            <div className="h-4 w-3/4 bg-white/5 rounded" />
            <div className="h-24 bg-violet-500/10 rounded-xl border border-violet-500/20" />
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full bg-white/10" />
              <div className="h-8 w-24 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4 fade-in">
          <div className="bg-white text-black px-6 py-3 rounded-2xl shadow-2xl font-bold flex items-center gap-2">
            <Info className="w-4 h-4" /> {toast}
          </div>
        </div>
      )}
      <footer className="text-center py-12 text-slate-500 text-sm border-t border-white/5">
        <p>© 2026 Ads Master System. Developed by Antigravity.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-violet-400">Terms</a>
          <a href="#" className="hover:text-violet-400">Privacy</a>
          <a href="#" className="hover:text-violet-400">Documentation</a>
        </div>
      </footer>
    </main>
  );
}
