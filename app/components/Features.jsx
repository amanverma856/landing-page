export default function Features() {
  return (
    <section className="py-20 bg-gray-50 text-center px-6">
      <h2 className="text-3xl font-bold mb-12">Powerful Features</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-3">AI Automation</h3>
          <p className="text-gray-600">
            Automate daily tasks and boost productivity with AI-driven workflows.
          </p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Smart Insights</h3>
          <p className="text-gray-600">
            Get real-time analytics and recommendations powered by machine learning.
          </p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-3">Secure Cloud</h3>
          <p className="text-gray-600">
            Your data is stored safely with enterprise-grade security and encryption.
          </p>
        </div>
      </div>
    </section>
  );
}
