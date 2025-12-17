export default function Services() {
  return (
    <section data-scroll-section className="px-6  py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-black font-bold">Our Services</h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            We offer a wide range of digital services designed to help businesses
            innovate, scale, and succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-xl text-black font-semibold mb-3">
              Technology Consulting
            </h3>
            <p className="text-gray-600">
              Expert guidance to help you choose the right technologies and
              strategies for your business goals.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-xl text-black font-semibold mb-3">
              Product Development
            </h3>
            <p className="text-gray-600">
              End-to-end development of scalable and high-quality digital
              products tailored to your needs.
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-xl text-black font-semibold mb-3">
              Digital Transformation
            </h3>
            <p className="text-gray-600">
              Helping businesses modernize their processes and systems using
              cutting-edge digital solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
