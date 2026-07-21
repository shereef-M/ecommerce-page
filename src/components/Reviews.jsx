const Reviews = () => {
  return (
    <div className="px-12 py-10">
      <h1 className="font-bold text-2xl mb-6">Customer Reviews</h1>
      <div className="grid grid-cols-3 gap-6 text-white">
        <div className="bg-gray-800 rounded-lg p-6 text-white">
          <p className="font-bold text-lg">Ibrahim babangida</p>
          <p className="text-yellow-400">⭐⭐⭐⭐</p>
          <p className="text-gray-300 mt-2">
            This car is absolutely amazing. Best purchase I ever made!
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 text-white">
          <p className="font-bold text-lg">hanif ahmed</p>
          <p className="text-yellow-400">⭐⭐⭐⭐⭐</p>
          <p className="text-gray-300 mt-2">
            I cant say i know the difference between this and a beast, i mean
            common
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 text-white">
          <p className="font-bold text-lg">sebastain frank</p>
          <p className="text-yellow-400">⭐⭐⭐⭐⭐</p>
          <p className="text-gray-300 mt-2">M4 COMP for life baby!!!!!!</p>
        </div>
      </div>
    </div>
  );
};
export default Reviews;

// A heading "Customer Reviews"
// 3 review cards in a row
// Each card has:
// Reviewer name
// Star rating ⭐
// Review comment

// Hints:

// Use grid grid-cols-3 gap-6 for the 3 cards
// Each card: bg-white rounded-xl shadow-md p-6
// Wrap everything in a px-12 py-10 container
