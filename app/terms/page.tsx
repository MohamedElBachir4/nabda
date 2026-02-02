export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-600">Last updated: February 2, 2026</p>
        </div>

        <div className="prose prose-pink max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Agreement to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing or using Nabda, you agree to be bound by these Terms
              of Service and all applicable laws and regulations. If you do not
              agree with any of these terms, you are prohibited from using this
              app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Medical Disclaimer
            </h2>
            <p className="text-gray-700 leading-relaxed font-medium text-pink-700 bg-pink-50 p-4 rounded-lg">
              Nabda is a health tracking and informational tool, NOT a medical
              device or service. The information provided by Nabda is for
              informational purposes only and should not be considered medical
              advice. Always consult with qualified healthcare professionals for
              medical advice, diagnosis, or treatment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Use License
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Permission is granted to temporarily use Nabda for personal,
              non-commercial purposes. This license shall automatically
              terminate if you violate any of these restrictions.
            </p>
            <p className="text-gray-700 leading-relaxed">You may not:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-4">
              <li>Modify or copy the app materials</li>
              <li>Use the materials for commercial purposes</li>
              <li>Attempt to reverse engineer any software in the app</li>
              <li>Remove any copyright or proprietary notations</li>
              <li>Transfer the materials to another person</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              User Accounts
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              When you create an account with us, you must provide accurate,
              complete, and current information. You are responsible for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>
                Maintaining the confidentiality of your account credentials
              </li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Acceptable Use
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You agree not to use Nabda to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Transmit harmful or malicious code</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt the app&apos;s functionality</li>
              <li>Collect or harvest personal information from other users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Intellectual Property
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The app and its original content, features, and functionality are
              owned by Nabda and are protected by international copyright,
              trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Data Ownership
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You retain all rights to the health data you input into Nabda. We
              claim no ownership over your personal health information. You may
              export or delete your data at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Nabda and its affiliates shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages resulting
              from your use or inability to use the app, including but not
              limited to reliance on any information obtained from the app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Termination
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may terminate or suspend your account and access to the app
              immediately, without prior notice, for any reason, including
              breach of these Terms. Upon termination, your right to use the app
              will immediately cease.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Changes to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these terms at any time. We will
              notify users of any material changes. Your continued use of Nabda
              after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Governing Law
            </h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms shall be governed by and construed in accordance with
              applicable laws, without regard to conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Contact Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about these Terms of Service, please
              contact us at:
            </p>
            <p className="text-pink-600 font-medium mt-4">legal@nabda.app</p>
          </section>
        </div>
      </div>
    </div>
  );
}
