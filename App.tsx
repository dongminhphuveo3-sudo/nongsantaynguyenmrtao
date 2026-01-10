
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import ProcessSection from './components/ProcessSection';
import ProductGrid from './components/ProductGrid';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import { Page } from './types';
import { getSmartRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [aiInput, setAiInput] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<{ productName: string, reason: string }[]>([]);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAiSearch = async () => {
    if (!aiInput.trim()) return;
    setLoadingAi(true);
    const results = await getSmartRecommendation(aiInput);
    setAiSuggestions(results);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-green-100 selection:text-green-900 scroll-smooth">
      <Header currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        {currentPage === Page.HOME && (
          <>
            <Hero setPage={setCurrentPage} />
            
            {/* AI Suggestion Bar */}
            <section className="relative -mt-16 z-20 max-w-5xl mx-auto px-4">
              <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-green-50 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-grow w-full">
                   <div className="flex items-center gap-2 mb-3 ml-4">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <p className="text-[10px] font-bold text-green-600 uppercase tracking-[0.2em]">Trợ Lý AI Mr Táo</p>
                   </div>
                   <input 
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAiSearch()}
                    type="text" 
                    placeholder="Tìm nông sản bồi bổ sức khỏe cho người lớn tuổi?" 
                    className="w-full px-8 py-5 rounded-3xl bg-gray-50 border-none focus:ring-2 focus:ring-green-400 transition-all text-slate-700 text-lg placeholder:text-gray-400"
                   />
                </div>
                <button 
                  onClick={handleAiSearch}
                  disabled={loadingAi}
                  className="bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-3xl font-bold shadow-xl shadow-green-200 transition-all w-full md:w-auto flex items-center justify-center gap-3 text-lg"
                >
                  {loadingAi ? (
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  )}
                  Tư Vấn AI
                </button>
              </div>

              {aiSuggestions.length > 0 && (
                <div className="mt-6 bg-white rounded-[40px] p-8 shadow-2xl border border-green-100 animate-in fade-in slide-in-from-top-6 duration-500">
                   <h5 className="font-black text-slate-800 text-xl mb-6 flex items-center gap-3">
                     <span className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75c-1.03 0-1.9-.4-2.524-.953l-.548-.547z"></path></svg>
                     </span>
                     Gợi ý thông minh:
                   </h5>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {aiSuggestions.map((s, idx) => (
                        <div key={idx} className="bg-green-50 p-6 rounded-3xl border border-green-100 group hover:bg-green-600 transition-all duration-300">
                           <p className="font-bold text-green-800 text-lg mb-2 group-hover:text-white">{s.productName}</p>
                           <p className="text-sm text-green-700 group-hover:text-green-50 leading-relaxed italic">"{s.reason}"</p>
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </section>

            <TrustSection />
            <ProcessSection />
            <ProductGrid setPage={setCurrentPage} />

            {/* Highlands Story Section */}
            <section className="py-24 bg-gray-50 overflow-hidden">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 relative">
                       <div className="relative z-10 rounded-[48px] overflow-hidden shadow-2xl border-8 border-white">
                          <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover aspect-[4/5]" alt="Người Nông Dân" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-10 left-10 text-white">
                             <p className="text-4xl font-serif italic mb-2">"Đất mẹ nuôi dưỡng ta, <br/> ta nuôi dưỡng sự tử tế."</p>
                             <p className="font-bold uppercase tracking-widest text-xs text-green-400">— Mr Táo, Founder</p>
                          </div>
                       </div>
                    </div>
                    
                    <div className="lg:w-1/2">
                       <span className="text-green-600 font-bold uppercase tracking-[0.3em] text-sm mb-6 block">Hồn Đất Bazan</span>
                       <h2 className="text-5xl font-black mb-8 text-slate-900 leading-[1.2]">Vì Một Việt Nam <br/> <span className="text-green-600">Nông Nghiệp Sạch</span></h2>
                       <p className="text-gray-600 text-lg leading-loose mb-10">
                          Mr Táo không chỉ là một thương hiệu, đó là tâm huyết của những người con sinh ra và lớn lên giữa những rẫy cà phê, vườn mắc ca bạt ngàn của Đắk Lắk, Gia Lai. 
                       </p>
                       <button 
                        onClick={() => setCurrentPage(Page.ABOUT)}
                        className="bg-slate-900 text-white px-10 py-5 rounded-3xl font-bold hover:bg-slate-800 transition-all shadow-2xl flex items-center gap-4"
                       >
                          Hành Trình Của Chúng Tôi
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                       </button>
                    </div>
                  </div>
               </div>
            </section>
            
            <InquiryForm />
          </>
        )}

        {currentPage === Page.PRODUCTS && (
          <div className="pt-10">
            <ProductGrid setPage={setCurrentPage} />
          </div>
        )}
        
        {currentPage === Page.ABOUT && (
          <section className="py-24">
            <div className="max-w-4xl mx-auto px-4">
              <div className="text-center mb-16">
                <span className="text-green-600 font-bold uppercase tracking-widest text-sm mb-4 block">Về Mr Táo</span>
                <h2 className="text-5xl font-black mb-8 text-slate-900">Câu Chuyện Đại Ngàn</h2>
              </div>
              
              <div className="aspect-[21/9] rounded-[48px] overflow-hidden mb-16 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1600&auto=format&fit=crop" className="w-full h-full object-cover" alt="History" />
              </div>
              
              <div className="prose prose-lg prose-green mx-auto text-gray-700 leading-loose">
                <p className="mb-6">
                  Khởi nguồn từ những năm 2010 tại thủ phủ cà phê Buôn Ma Thuột, Mr Táo được thành lập với một khao khát duy nhất: <strong>Khẳng định vị thế nông sản Việt.</strong>
                </p>
                <div className="bg-green-50 p-10 rounded-[32px] border-l-8 border-green-600 my-12">
                   <h5 className="text-2xl font-black text-green-900 mb-4">Cam Kết Vàng Của Mr Táo</h5>
                   <ul className="space-y-4">
                     <li className="flex items-start gap-3">
                        <span className="text-green-600 font-bold text-xl">✓</span>
                        <span>Không sử dụng hương liệu và chất tạo màu nhân tạo.</span>
                     </li>
                     <li className="flex items-start gap-3">
                        <span className="text-green-600 font-bold text-xl">✓</span>
                        <span>Minh bạch 100% quy trình sản xuất và vùng trồng.</span>
                     </li>
                   </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {currentPage === Page.CONTACT && <InquiryForm />}
      </main>

      <Footer setPage={setCurrentPage} />

      {/* Floating Action Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setCurrentPage(Page.CONTACT)}
          className="bg-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
