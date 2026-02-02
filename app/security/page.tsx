export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Security</h1>
          <p className="text-gray-600">How we protect your data</p>
        </div>

        <div className="prose prose-pink max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Our Security Commitment
            </h2>
            <p className="text-gray-700 leading-relaxed">
              At Nabda, security is not an afterthought—it&apos;s built into
              every aspect of our platform. We understand that you&apos;re
              trusting us with your most personal health information, and we
              take that responsibility seriously.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Data Encryption
            </h2>
            <div className="bg-pink-50 p-6 rounded-lg mb-4">
              <h3 className="text-xl font-semibold text-pink-900 mb-3">
                End-to-End Encryption
              </h3>
              <p className="text-gray-700 leading-relaxed">
                All your health data is encrypted using industry-standard
                AES-256 encryption both in transit and at rest. This means your
                data is unreadable to anyone except you.
              </p>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-pink-900 mb-3">
                Secure Transmission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We use TLS 1.3 to encrypt all data transmitted between your
                device and our servers, protecting against interception and
                tampering.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Infrastructure Security
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-3 ml-4">
              <li>
                Hosted on enterprise-grade cloud infrastructure with 99.9%
                uptime
              </li>
              <li>Regular security audits and penetration testing</li>
              <li>Automated vulnerability scanning and patching</li>
              <li>Multi-factor authentication for all team access</li>
              <li>Strict access controls and audit logging</li>
              <li>Regular data backups with encrypted storage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Compliance & Standards
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nabda adheres to the highest security and privacy standards:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>HIPAA-compliant security practices</li>
              <li>GDPR compliant data handling</li>
              <li>SOC 2 Type II certified infrastructure</li>
              <li>Regular third-party security assessments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your Account Security
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You can enhance your account security by:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Using a strong, unique password</li>
              <li>Enabling two-factor authentication (coming soon)</li>
              <li>Keeping your email address up to date</li>
              <li>Logging out on shared devices</li>
              <li>Reviewing account activity regularly</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Incident Response
            </h2>
            <p className="text-gray-700 leading-relaxed">
              In the unlikely event of a security incident, we have a
              comprehensive response plan that includes immediate notification
              to affected users, transparent communication about the incident,
              and swift action to prevent future occurrences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Report a Security Issue
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you discover a security vulnerability, please report it to us
              immediately at:
            </p>
            <p className="text-pink-600 font-medium mt-4">security@nabda.app</p>
            <p className="text-gray-700 leading-relaxed mt-4">
              We appreciate responsible disclosure and will work with you to
              address any issues promptly.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
