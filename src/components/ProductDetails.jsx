const ProductDetails = () => {
  return (
    <div className="pt-4">
      <div className="text-2xl font-bold">BMW M4 competition</div>
      <div className="text-green-800 mt-2 text-3xl font-bold">$120000</div>
      <div>⭐⭐⭐⭐⭐</div>
      <p>This is one of the best cars ever made</p>
      <div className="flex gap-2 mt-4">
        <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100">
          S
        </button>
        <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100">
          M
        </button>
        <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100">
          L
        </button>
        <button className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100">
          XL
        </button>
      </div>
      <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">
        Add to Cart 🛒
      </button>
    </div>
  );
};
export default ProductDetails;

// Product name — big and bold
// Price — large, colored
// Star rating — just use ⭐⭐⭐⭐⭐ emoji
// Short description — a few sentences
// Size selector — 4 buttons: S, M, L, XL
// Add to Cart button — full width, prominent color
