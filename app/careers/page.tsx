export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Careers</h1>
          <p className="text-xl text-gray-600">
            Join our mission to empower women&apos;s health
          </p>
        </div>

        <div className="text-center py-20">
          <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-pink-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            No Open Positions
          </h2>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            We&apos;re not currently hiring, but we&apos;re always interested in
            connecting with talented individuals who are passionate about
            women&apos;s health.
          </p>
          <p className="text-gray-600">
            Feel free to reach out at{" "}
            <a
              href="mailto:careers@nabda.app"
              className="text-pink-600 font-medium hover:text-pink-700"
            >
              careers@nabda.app
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
