

function Footer() {
  return (
    <footer className="w-full border-t border-[#e5e5e5]  py-8 bg-amber-50/50">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-8 bg=[#FDFBF7 ">
        
        {/* اللوجو والسلوجان على الشمال */}
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-bold tracking-[0.2em] text-black">
            MAISON
          </h2>
          <p className="text-[11px] font-medium text-gray-500">
            The Art of Living Well
          </p>
        </div>

        {/* حقوق النشر على اليمين */}
        <div>
          <p className="text-[11px] text-gray-400">
            © 2024 Maison. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;