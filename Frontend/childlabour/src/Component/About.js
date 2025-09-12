import Navbarss from "./Navbarss";

export default function About() 
{
  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4 animate__animated animate__fadeInDown">
            About the <span className="text-green-600">Child Labour Reporting & Rescue Portal</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto animate__animated animate__fadeIn">
            Our mission is to protect vulnerable children from exploitation by providing a trusted platform 
            where the community can report and assist in the rescue efforts. 
            We collaborate closely with authorities to bring justice and safety to every child.
          </p>
        </div>

        {/* Gallery */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[ 
            "https://www.shutterstock.com/image-photo/poor-children-work-construction-sites-600nw-2465430711.jpg", 
            "https://img.freepik.com/free-photo/world-day-against-child-labour-concept_1150-44310.jpg",
            "https://theindianlaw.in/wp-content/uploads/2023/09/Child-Labour-in-India.jpg",
            "https://www.ft.com/__origami/service/image/v2/images/raw/http%3A%2F%2Fcom.ft.imagepublish.upp-prod-eu.s3.amazonaws.com%2Fe3f186c6-53c9-11e6-9664-e0bdc13c3bef?source=next-article&fit=scale-down&quality=highest&width=700&dpr=1",
            "https://media.istockphoto.com/id/175527039/photo/child-labour.jpg?s=612x612&w=0&k=20&c=6O4qLMizl5FWrokkhermuNQeGJM5wN8NCLZA82qsQ5E=",
            "https://t4.ftcdn.net/jpg/07/15/77/17/360_F_715771761_46mAdRUL39eoU9yyTiWW3tEDEgRrmdvO.jpg"
          ].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
              <img 
                src={src} 
                alt={`Gallery image ${i + 1}`} 
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
