export default function VideoDemo() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-center items-center">
        <div className="flex justify-center items-center bg-red-600 border border-red-600 w-65 h-10 rounded-full px-6 py-1 mb-1 text-white font-semibold hover:bg-red-700 ">
            <button>Discover How System Works</button>
        </div>
        </div>
        {/* Heading */}
        <div className="text-center mb-1">
          <h2 className="text-4xl md:text-5xl mt-12 font-extrabold tracking-tight text-black">
            How Our{" "}
            <div className="mb-12 text-red-600">
              Inventory System Works
            </div>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Watch how easily you can track products, manage stock
            <div></div>, and grow your business in minutes.
             Start using done-for-you content <div></div> to grow your sales, audience,
             and authority in no time.
          </p>
        </div>
        <div className="w-full  py-8 flex justify-center items-center">
      <a
        href="https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-full border border-white bg-black px-8 py-4 text-white font-semibold text-lg hover:bg-red-600 transition"
      >
        ▶ Discover More
      </a>
    </div>
        {/* Video Wrapper */}
        <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">

          {/* Optional dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>

          <video
            src="https://entrepedia-products.com/website/scrolling.mp4"
            poster="https://framerusercontent.com/images/Bk8arqrfGxts3p1Pgct6VGD4GU.jpeg?width=1280&height=627"
            loop
            playsInline
            autoPlay
            muted
            controls
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
