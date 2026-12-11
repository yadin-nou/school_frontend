import galic_bread from "../../assets/galic_bread.png";
import fry_rice from "../../assets/fryrice.png";
const Carousel = () => {
  return (
    <>
      <div className="carousel carousel-center  bg-amber-50 rounded-box max-w-md space-x-4 p-4 overflow-x-scroll">
        <div className="carousel-item">
          <img alt="fryrice" src={fry_rice} className="rounded-box" />
        </div>
        <div className="carousel-item">
          <img alt="Galic Bread" src={galic_bread} className="rounded-box" />
        </div>
        <div className="carousel-item">
          <img
            alt="Tailwind CSS component"
            src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
            className="rounded-box"
          />
        </div>

        <div className="carousel-item">
          <img
            alt="Tailwind CSS component"
            src="https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp"
            className="rounded-box"
          />
        </div>
      </div>
    </>
  );
};

export default Carousel;
