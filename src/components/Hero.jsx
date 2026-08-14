
// استيراد الصورة بالشكل الصحيح من مجلد assets/images
import heroBg from "../assets/images/zoha-gohar-suOow8A3QWU-unsplash.jpg";

export default function Hero() {
  return (
    <section 
      /* الأبعاد والتنسيقات الخاصة بالسكشن لتطابق التصميم وتملأ الشاشة بالشكل المناسب */
      className="w-full h-[calc(100vh-80.8px)] min-h-[500px] max-h-[700px] flex flex-col justify-center items-start bg-cover bg-center text-white relative px-8 md:px-16"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* طبقة تظليل لتوضيح النصوص على الخلفية */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* المحتوى مع مسافات وتنسيق ألوان تطابق الديزاين */}
      <div className="relative z-10 flex flex-col items-start gap-6 max-w-[600px]">
        
        {/* العنوان الرئيسي */}
        <h1 className="text-[42px] md:text-[56px] font-serif font-semibold leading-[1.15] tracking-tight">
          Curated Luxury.
          <br />
          Delivered.
        </h1>

        {/* النص الفرعي */}
        <p className="text-[15px] md:text-[17px] text-[#E0E0E0] max-w-[460px] leading-relaxed font-light">
          Discover an exclusive selection of premium products — crafted for those who appreciate the finest.
        </p>

        {/* زر Explore Collection */}
        <button className="flex items-center gap-3 px-7 py-3.5 bg-[#E6B85C] hover:bg-[#d8a94d] text-[#1A1A1A] rounded-md font-medium text-[15px] transition-all duration-200 mt-2 cursor-pointer shadow-sm">
          Explore Collection
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>

      </div>
    </section>
  );
}