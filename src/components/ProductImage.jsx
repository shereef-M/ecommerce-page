const ProductImage = () => {
  return (
    <div  >
      {/* Main image */}
      <div className="bg-gray-300 w-full h-96 rounded-xl">Large Image</div>

      {/* Thumbnails */}
      <div className="flex gap-3 mt-4">
        <div className="bg-gray-400 w-20 h-20 rounded-lg cursor-pointer hover:opacity-75">
          Thumb 1
        </div>
        <div className="bg-gray-400 w-20 h-20 rounded-lg cursor-pointer hover:opacity-75">
          Thumb 2
        </div>
        <div className="bg-gray-400 w-20 h-20 rounded-lg cursor-pointer hover:opacity-75">
          Thumb 3
        </div>
      </div>
    </div>
  );
};
export default ProductImage;

