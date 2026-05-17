export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary text-tertiary px-6 py-2 flex flex-col md:flex-row justify-between text-sm text-center md:text-left gap-2 md:gap-0 font-medium items-center">
      <div>📧 abcschool@gmail.com | 📞 +91 9876543210</div>
      <div className="flex items-center gap-2">
        <span>Mon – Sat: 8:00 AM – 4:00 PM</span>
        <span className="hidden md:inline">|</span>
        <span className="bg-secondary text-primary px-3 py-1 rounded-full font-bold tracking-wider text-xs uppercase shadow-sm">
          Building Future Leaders
        </span>
      </div>
    </header>
  );
}
