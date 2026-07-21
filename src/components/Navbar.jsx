const Navbar = () => {
  return (
    <div className="bg-gray-800 text-white flex justify-between items-center px-6 py-4">
      <div className="text-3xl">Logo</div>
      <div className="flex gap-4 ">
        <a className="hover:text-gray-400" href="#">
          Home
        </a>
        <a className="hover:text-gray-400" href="#">
          Products
        </a>
        <a className="hover:text-gray-400" href="#">
          About
        </a>
        <div className="relative">
          <span className="text-2xl cursor-pointer">🛒</span>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            2
          </span>
        </div>
      </div>
    </div>
  );
};
export default Navbar;

// Dark background
// Logo on the left
// Navigation links on the right — Home, Products, About
// A cart icon (just use 🛒 emoji for now)
