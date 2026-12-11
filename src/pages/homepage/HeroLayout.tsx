import Carousel from "./Carousel";
const HeroLayout = () => {
  return (
    <>
      <div className="hero bg-amber-50 ">
        <div className="hero-content flex-col lg:flex-row-reverse">
          {/* <img
            alt="Tailwind CSS hero component"
            src={hereIMG}
            className="max-w-sm rounded-lg shadow-2xl"
          /> */}
          <Carousel />
          <div>
            <h3 className="bg-amber-200 text-amber-900 w-55 text-center rounded text-xs mb-5 h-6 flex flex-row justify-center items-center">
              SCHOOL CANTEEN PRE-ORDERING
            </h3>
            <h1 className="text-5xl font-bold text-purple-900">
              Order Lunch today,
              <br />
              <span className="text-amber-600">skip the queue</span> at school.
            </h1>
            <p className="py-6 text-gray-600">
              Parents pre-order canteen meals for their children in a few taps.
              <br />
              Canteen staff see every order on a kitchen display, so food is
              ready when students are.
            </p>
            <div className="flex gap-3">
              <button className="btn bg-purple-900  hover:bg-amber-600 text-white">
                Order
              </button>
              <button className="btn  bg-purple-900  hover:bg-amber-600  text-white">
                View Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroLayout;
