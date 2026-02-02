import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <h1 className="text-2xl font-bold text-pink-600">Nabda</h1>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Button
              variant="ghost"
              asChild
              className="text-gray-700 hover:text-pink-600 hover:bg-pink-50"
            >
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button
              asChild
              className="bg-pink-600 hover:bg-pink-700 text-white"
            >
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-pink-50 via-rose-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium mb-4">
              ✨ Your personal health companion
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Track Your Cycle,
              <br />
              <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                Understand Your Body
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              AI-powered cycle tracking that helps you understand patterns,
              predict changes, and take control of your health with personalized
              insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="text-lg px-10 py-6 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg shadow-pink-200"
              >
                <Link href="/auth/signup">Start Tracking Free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-10 py-6 border-2 border-pink-300 text-pink-700 hover:bg-pink-50"
              >
                <Link href="/auth/login">Watch Demo</Link>
              </Button>
            </div>
            <p className="text-sm text-gray-500 pt-4">
              ✓ Free forever &nbsp;&nbsp; ✓ No credit card required &nbsp;&nbsp;
              ✓ Privacy-first
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to
              <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                {" "}
                Track & Thrive
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help you understand your body better
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">📅</span>
                </div>
                <CardTitle className="text-pink-900">Period Tracking</CardTitle>
                <CardDescription>
                  Log your cycle with ease. Track flow, predict your next
                  period, and identify patterns over time.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">😊</span>
                </div>
                <CardTitle className="text-pink-900">Mood & Symptoms</CardTitle>
                <CardDescription>
                  Track your emotions and physical symptoms to understand how
                  your cycle affects your daily life.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">🤖</span>
                </div>
                <CardTitle className="text-pink-900">AI Insights</CardTitle>
                <CardDescription>
                  Get personalized predictions and health insights powered by
                  intelligent pattern recognition.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">💬</span>
                </div>
                <CardTitle className="text-pink-900">
                  Health Assistant
                </CardTitle>
                <CardDescription>
                  Chat with our AI assistant anytime. Get answers about your
                  cycle, symptoms, and wellness tips.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">🔒</span>
                </div>
                <CardTitle className="text-pink-900">
                  Private & Secure
                </CardTitle>
                <CardDescription>
                  Your data is encrypted and protected with enterprise-grade
                  security. Only you can access it.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-pink-100 hover:border-pink-300 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <CardTitle className="text-pink-900">
                  Pattern Analytics
                </CardTitle>
                <CardDescription>
                  Beautiful visualizations help you spot trends and make
                  informed decisions about your health.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Why Choose
                <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  {" "}
                  Beat?
                </span>
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-pink-900">
                      Intelligent Predictions
                    </h3>
                    <p className="text-gray-600">
                      Our AI learns your unique patterns to provide accurate
                      cycle forecasts and personalized insights.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-pink-900">
                      Simple & Intuitive
                    </h3>
                    <p className="text-gray-600">
                      Beautifully designed interface makes tracking effortless.
                      Log your data in seconds.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-pink-900">
                      Your Privacy Matters
                    </h3>
                    <p className="text-gray-600">
                      End-to-end encryption ensures your intimate health data
                      stays completely private and secure.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-pink-900">
                      Free Forever
                    </h3>
                    <p className="text-gray-600">
                      All essential features are completely free. No hidden
                      costs, no subscriptions required.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-200 to-rose-200 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-3 bg-pink-200 rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl"></div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-16 bg-pink-50 rounded-lg"></div>
                      <div className="h-16 bg-rose-50 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-600 to-rose-600">
        <div className="container mx-auto max-w-4xl text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-95">
            Join thousands of women who trust Nabda for their cycle tracking and
            health insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="text-lg px-10 py-6 bg-white text-pink-600 hover:bg-gray-100"
            >
              <Link href="/auth/signup">Start Tracking Today</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-lg px-10 py-6 border-2 border-white text-white hover:bg-white/10"
            >
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
          <p className="text-sm mt-8 opacity-75">
            No credit card required • Free forever • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="font-bold text-gray-900">Nabda</span>
            </div>
            <p className="text-sm text-gray-600 max-w-2xl">
              Nabda is a supportive health companion providing insights and
              information, not medical diagnoses. Always consult healthcare
              professionals for medical advice.
            </p>
            <div className="text-sm text-gray-500">
              © 2026 Nabda. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
