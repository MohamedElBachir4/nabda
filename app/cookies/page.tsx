export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Cookie Policy
          </h1>
          <p className="text-gray-600">Last updated: February 2, 2026</p>
        </div>

        <div className="prose prose-pink max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              What Are Cookies?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Cookies are small text files that are placed on your device when
              you visit our website. They help us provide you with a better
              experience by remembering your preferences and understanding how
              you use our app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              How We Use Cookies
            </h2>

            <div className="space-y-4">
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-3">
                  Essential Cookies
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  These cookies are necessary for the app to function properly.
                  They enable core functionality such as:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>User authentication and session management</li>
                  <li>Security features</li>
                  <li>Remembering your login state</li>
                </ul>
              </div>

              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-3">
                  Performance Cookies
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  These cookies help us understand how visitors interact with
                  our app by collecting anonymous information:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Pages visited and time spent</li>
                  <li>Error messages encountered</li>
                  <li>General usage patterns</li>
                </ul>
              </div>

              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-pink-900 mb-3">
                  Functionality Cookies
                </h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  These cookies remember your preferences to provide a
                  personalized experience:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Language preferences</li>
                  <li>Display settings</li>
                  <li>Customization options</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Third-Party Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We use minimal third-party services that may set their own
              cookies:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-4">
              <li>Authentication providers (for secure login)</li>
              <li>Analytics services (to improve our app)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              We carefully vet all third-party services to ensure they meet our
              privacy and security standards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Managing Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You have control over cookies. You can:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Delete cookies from your browser at any time</li>
              <li>Block cookies through your browser settings</li>
              <li>Set your browser to notify you when cookies are being set</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4 bg-yellow-50 p-4 rounded-lg">
              <strong>Note:</strong> Blocking essential cookies may affect the
              functionality of Nabda and prevent you from using certain
              features.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Cookie Retention
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Different cookies have different lifespans:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-4">
              <li>
                <strong>Session cookies:</strong> Deleted when you close your
                browser
              </li>
              <li>
                <strong>Persistent cookies:</strong> Remain until expiration or
                manual deletion (typically 1-12 months)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Updates to This Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Cookie Policy from time to time. We will notify
              you of any significant changes by posting the new policy on this
              page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Questions?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about our use of cookies, please contact us
              at:
            </p>
            <p className="text-pink-600 font-medium mt-4">privacy@nabda.app</p>
          </section>
        </div>
      </div>
    </div>
  );
}
