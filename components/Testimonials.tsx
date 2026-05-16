import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Kofi Mensah",
    role: "CEO, Accra Logistics",
    quote: "Tiqbooks transformed our tax season. Their deep knowledge of GRA requirements is unmatched.",
    rating: 5,
  },
  {
    name: "Ama Boateng", 
    role: "Finance Director",
    quote: "The integration with Draftworx was seamless. We finally have real-time visibility into our statutory filings.",
    rating: 5,
  },
  {
    name: "Daniel Osei",
    role: "Managing Partner",
    quote: "Reliable, professional, and locally focused. They understand the Ghanaian business landscape like no one else.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by leading Ghanaian businesses for expert accounting, tax compliance, and financial advisory services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-navy-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-navy-600 font-semibold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
