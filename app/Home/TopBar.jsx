const TopBar = () => {
  return (
    <div className="bg-[#1c1c1c] text-white text-[13px] px-6 py-2 flex justify-between items-center">
      {/* Left side */}
      <p className="text-gray-300">
        Welcome to Emarket! Wrap new offers / gift every single day on Weekends – 
        <span className="text-red-400 ml-1">New Coupon code: Happy2017</span>
      </p>

      {/* Right side */}
      <div className="flex items-center space-x-5 text-gray-300">
        <a href="#" className="hover:text-white">Seller Login</a>
        <span className="text-gray-500">|</span>
        <a href="#" className="hover:text-white">Browse sellers</a>
        <span className="text-gray-500">|</span>
        <a href="#" className="hover:text-white">Login / Register</a>
        <span className="text-gray-500">|</span>
        <span>$ US Dollar</span>
        <span className="text-gray-500">|</span>
        <span>English</span>
      </div>
    </div>
  );
};

export default TopBar;
