export default function Hero() {
return (
    <section data-scroll-section className="flex bg-[url('/image.png')] bg-contain h-screen flex-col items-center justify-center text-center px-6 py-24 bg-opacity-900 ">
        <h1 className="text-4xl data-scroll data-scroll-speed='1' text-gray-900 backdrop-blur-md md:text-5xl font-bold max-w-3xl">
            Empowering Businesses with Modern Digital Solutions
        </h1>

        <p className="mt-6 data-scroll data-scroll-speed='2' backdrop-blur-sm text-gray-600 max-w-2xl">
            Sammunat helps companies build scalable, efficient, and innovative
            digital products through expert consulting and technology solutions.
        </p>

        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Get Started
        </button>
    </section>
);
}
