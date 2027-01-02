import { Link, NavLink } from "react-router-dom";
import canTeenLogo from "../../assets/school-canteen-logo.png";
import { useAppSelector } from "../../redux/hook";
import { Users } from "../../features/user/userSlice";
import { CartView } from "../../pages";

const Header = () => {
  const { user } = useAppSelector((state) => state.userInfo) as {
    user: Users | null;
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `btn text-white hover:bg-amber-600 ${isActive ? "bg-amber-600" : "bg-purple-900"}`;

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
              className="cursor-pointer w-15 h-15"
            />
            <p className="p-2">
              {!user?._id ? "School Canteen" : `Welcome, ${user?.fName}`}
            </p>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <button>
                  <Link to="/">Home</Link>
                </button>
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
            {!user?._id ? (
              <>
                <ul className="menu menu-horizontal px-1">
                  <li>
                    <NavLink to="/login" className={linkClass}>
                      Login
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/signup" className={linkClass}>
                      Signup
                    </NavLink>
                  </li>
                  <li>
                    {/* <NavLink to="/cart" className={linkClass}>
                      Cart
                    </NavLink> */}
                    <CartView />
                  </li>
                </ul>
              </>
            ) : (
              <>
                {/* <ul className="menu menu-horizontal px-1">
                  <li>
                    <NavLink to="/login" className={linkClass}>
                      DashBoard
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/logout" className={linkClass}>
                      Logout
                    </NavLink>
                  </li>
                  <li>
                    <CartView />
                  </li>
                </ul> */}

                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full">
                      <img
                        alt="Tailwind CSS Navbar component"
                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      />
                    </div>
                  </div>
                  <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                  >
                    <li>
                      <NavLink to="/login" className={linkClass}>
                        DashBoard
                        <span className="badge">New</span>
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/profile" className={linkClass}>
                        Profile
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/setting" className={linkClass}>
                        Setting
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/logout" className={linkClass}>
                        Logout
                      </NavLink>
                    </li>
                  </ul>
                </div>
                <CartView />
              </>
            )}
          </div>
        </div>
        {/* Menu in mobile view */}
        <div className="collapse-content lg:hidden z-1">
          <ul className="menu">
            <li>
              <button>
                <Link to="/">Home</Link>
              </button>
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
