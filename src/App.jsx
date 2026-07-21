import Navbar from "./components/Navbar";
import ProductImage from "./components/ProductImage";
import ProductDetails from "./components/ProductDetails";
import Reviews from "./components/Reviews";

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="flex gap-8 px-12 py-10">
        <div className="w-1/2">
          <ProductImage />
        </div>
        <div className="w-1/2">
          <ProductDetails />
        </div>
      </div>
      <Reviews />
    </div>
  );
};

export default App;
