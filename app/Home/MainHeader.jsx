import { Heart, ShoppingCart, User } from "lucide-react";

const MainNav = () => {
  return (
    <nav className="bg-[#9bf6ff] text-black text-[14px] font-medium">
      <div className="container mx-auto flex items-center justify-between px-6 h-16">
        
        {/* Left: Logo */}
        <div className="flex items-center space-x-2">
          
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-lg tracking-wide">MMMarket</span>
            <span className="text-xs text-white/80">all in one store</span>
          </div>
        </div>

        {/* Center: Nav Links */}
        <ul className="flex space-x-6 ml-10">
          <li><a href="#" className="hover:underline">Home</a></li>
          <li><a href="#" className="hover:underline">Pages</a></li>
          <li><a href="#" className="hover:underline">Blog</a></li>
          <li><a href="#" className="hover:underline">Shop</a></li>
          <li><a href="#" className="hover:underline">Collections</a></li>
          <li><a href="#" className="hover:underline">Marketplace</a></li>
        </ul>

        {/* Right: Login, Hotline, Icons */}
        <div className="flex items-center space-x-6">
          {/* Login */}
          <a href="#" className="flex items-center space-x-1 hover:text-gray-200">
            <User size={18} />
            <span>Login / Register</span>
          </a>

          {/* Hotline */}
          <span className="text-sm">Hotline: (+1234) 567 890</span>
        </div>
      </div>
    </nav>
  );
};

export default MainNav;
