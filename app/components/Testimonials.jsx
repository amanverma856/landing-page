export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white text-center">
      <h2 className="text-3xl font-bold mb-10">What Our Users Say</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="p-6 border rounded-lg">
          <p className="text-gray-700 mb-3">
            “SmartAI boosted my workflow by 10x. The automation tools are brilliant!”
          </p>
          <h4 className="font-semibold">Aman Kumar</h4>
        </div>

        <div className="p-6 border rounded-lg">
          <p className="text-gray-700 mb-3">
            “The insights helped me understand my customers better. Highly recommended!”
          </p>
          <h4 className="font-semibold">Priya Sharma</h4>
        </div>

        <div className="p-6 border rounded-lg">
          <p className="text-gray-700 mb-3">
            “A must-have tool for startups. Easy to use and extremely powerful.”
          </p>
          <h4 className="font-semibold">Rohit Verma</h4>
        </div>
      </div>
    </section>
  );
}
