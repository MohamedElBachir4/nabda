export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Nabda</h1>
          <p className="text-xl text-gray-600">
            Your trusted companion for cycle tracking and wellness
          </p>
        </div>

        <div className="prose prose-pink max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Nabda was created with a simple mission: to empower women with the
              knowledge and tools to understand their bodies better. We believe
              that cycle tracking should be gentle, intelligent, and completely
              private.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We provide a comprehensive health tracking platform that combines:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Intuitive cycle and period tracking</li>
              <li>Mood and symptom logging</li>
              <li>AI-powered pattern recognition and predictions</li>
              <li>Personalized health insights</li>
              <li>A supportive AI chatbot for questions and guidance</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <div className="space-y-4">
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-2">
                  Privacy First
                </h3>
                <p className="text-gray-700">
                  Your health data is yours alone. We use enterprise-grade
                  encryption and never share your information with third
                  parties.
                </p>
              </div>
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-2">
                  Evidence-Based
                </h3>
                <p className="text-gray-700">
                  Our insights are grounded in scientific research and designed
                  to complement professional medical care.
                </p>
              </div>
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-2">
                  Accessible to All
                </h3>
                <p className="text-gray-700">
                  We believe everyone deserves access to quality health tracking
                  tools, which is why Nabda is free forever.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Commitment
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are committed to continuously improving Nabda based on user
              feedback and the latest health research. Your trust is our most
              valuable asset, and we work every day to earn and maintain it.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
