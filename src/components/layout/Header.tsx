import canTeenLogo from "../../assets/school-canteen-logo.png";
const Header = () => {
  return (
    <>
      <div className="max-lg:collapse bg-base-200 lg:mb-3 shadow-sm w-full rounded-md">
        <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
        <label
          htmlFor="navbar-1-toggle"
          className="fixed inset-0 hidden max-lg:peer-checked:block"
        ></label>

        <div className="collapse-title navbar">
          <div className="navbar-start">
            <label
              htmlFor="navbar-1-toggle"
              className="btn btn-ghost lg:hidden"
            >
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            {/* <button className="btn btn-ghost text-xl">School Canteen</button> */}
            <img
              src={canTeenLogo}
              alt="school canteen logo"
              className="cursor-pointer"
            />
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <button>Home</button>
              </li>
              <li>
                <button>Menu</button>
              </li>
              <li>
                <button>Contacts</button>
              </li>
              <li>
                <button>FAQ</button>
              </li>
            </ul>
          </div>

          <div className="navbar-end">
            <ul className="menu menu-horizontal px-1">
              <li>
                <button className="btn  bg-purple-900 hover:bg-amber-600 text-white">
                  Login
                </button>
              </li>
              <li>
                <button className="btn  bg-purple-900 hover:bg-amber-600 text-white">
                  Signup
                </button>
              </li>
            </ul>
          </div>
        </div>
        {/* Menu in mobile view */}
        <div className="collapse-content lg:hidden z-1">
          <ul className="menu">
            <li>
              <button>Home</button>
            </li>
            <li>
              <button>Menu</button>
            </li>
            <li>
              <button>Contact</button>
            </li>
            <li>
              <button>FAQ</button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
