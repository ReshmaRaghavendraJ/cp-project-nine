import { Link } from "react-router-dom";
import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      <div className="bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 min-h-screen flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-900 mb-6 animate__animated animate__fadeInDown">
            Welcome to the <br />
            <span className="text-yellow-700">Child Labour Reporting & Rescue Portal</span>
          </h1>

          <p className="text-lg text-yellow-800 mb-8 animate__animated animate__fadeIn">
            A platform empowering citizens to report cases of child labour and assist in their rescue.
            Join us in creating a safer, kinder world for every child.
          </p>

          <Link
            to="/Register"
            className="inline-block bg-yellow-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-700 transition-all duration-300 animate__animated animate__fadeInUp"
          >
            Register Now
          </Link>
        </div>
      </div>
    </>
  );
}
