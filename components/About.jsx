export default function About() {
  return (
    <section data-scroll-section className="px-6 h-screen py-20 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">About Sammunat</h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          Sammunat is a technology-driven company focused on helping businesses
          grow through innovative digital solutions, strategic consulting, and
          modern software development.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold text-xl mb-2">Our Mission</h3>
          <p className="text-gray-600">
            To empower organizations by delivering reliable, scalable, and
            impactful digital products.
          </p>
        </div>

        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold text-xl mb-2">Our Vision</h3>
          <p className="text-gray-600">
            To become a trusted global partner for businesses embracing digital
            transformation.
          </p>
        </div>

        <div className="p-6 border rounded-lg">
          <h3 className="font-semibold text-xl mb-2">Our Values</h3>
          <p className="text-gray-600">
            Innovation, transparency, and a strong commitment to client success.
          </p>
        </div>
      </div>
    </section>
  );
}
