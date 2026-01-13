import { Star } from "lucide-react";

export default function ReviewHero() {
  const reviews = [
    {
      name: "John Doe",
      role: "Entrepreneur",
      rating: 5,
      text: "This platform gave me complete freedom to scale my business and engage my audience effectively.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sarah Lee",
      role: "Content Creator",
      rating: 4,
      text: "Amazing tools and resources! The Master Library is a game-changer for content planning.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Alex Johnson",
      role: "Startup Founder",
      rating: 5,
      text: "I love how intuitive and flexible everything is. The community support is fantastic!",
      image: "https://randomuser.me/api/portraits/men/65.jpg",
    },
  ];

  return (
    <section className="relative w-full bg-black py-32 flex flex-col items-center justify-center">
      <div className="max-w-5xl px-4 text-center flex flex-col items-center gap-12">
        <button className="w-60 py-1 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition">
          Discover Master Library
        </button>
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-white">
          What's Our 
          <div className="text-red-600">
          Community Users Say
          </div>
        </h2>
        <p className="text-white text-lg md:text-xl">
          Real feedback from our community
        </p>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl shadow-lg flex flex-col justify-between h-full transition hover:shadow-2xl"
            >
              {/* Profile Image */}
              <div className="flex flex-col items-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-16 h-16 rounded-full border-2 border-red-600 mb-3 object-cover"
                />
                
                {/* Reviewer Name & Role */}
                <h3 className="text-white font-bold text-lg">{review.name}</h3>
                <p className="text-gray-400 text-sm">{review.role}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating ? "text-red-600" : "text-gray-700"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-white text-base">{review.text}</p>
            </div>
          ))}
        </div>

        {/* Call to Action Button */}
        <button className="mt-12 w-72 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition">
          Join Our Community
        </button>
        
      </div>
    </section>
  );
}
