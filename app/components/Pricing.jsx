export default function Pricing() {
  return (
    <section className="py-20 bg-gray-100 text-center px-6">
      <h2 className="text-3xl font-bold mb-12">Simple Pricing</h2>

      <div className="max-w-md mx-auto p-8 bg-white shadow rounded-xl">
        <h3 className="text-2xl font-semibold mb-3">Pro Plan</h3>
        <p className="text-gray-700 mb-6">
          Unlock all AI features for your business.
        </p>

        <p className="text-4xl font-bold mb-6">₹499/month</p>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-md">
          Choose Plan
        </button>
      </div>
    </section>
  );
}
