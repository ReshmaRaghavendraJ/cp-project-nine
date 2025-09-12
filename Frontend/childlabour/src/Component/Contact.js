import Navbarss from "./Navbarss";

export default function Contact() {
  return (
    <>
      <Navbarss />

      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-center px-6 py-16"
        style={{
          backgroundImage: `url('https://t3.ftcdn.net/jpg/09/12/11/10/360_F_912111010_GYdqbvoHm3Ub4htbnd5gdUJ8kG9aJepB.jpg')`,
        }}
      >
        <div className="bg-white bg-opacity-90 rounded-lg shadow-xl max-w-lg w-full p-8 animate__animated animate__fadeInUp text-center">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            Contact Us
          </h2>

          <div className="space-y-6 text-gray-700 text-lg">
            <div>
              <h3 className="font-semibold text-green-600 mb-1">Location</h3>
              <p>123 Rescue Lane, Bangalore-23, Country India</p>
            </div>

            <div>
              <h3 className="font-semibold text-green-600 mb-1">Email</h3>
              <p>
                <a href="mailto:support@childlabourportal.com" className="text-green-700 hover:underline">
                  support@childlabourportal.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-green-600 mb-1">Phone</h3>
              <p>+91 45754767864</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
