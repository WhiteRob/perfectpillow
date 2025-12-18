import { useState } from 'react';

export default function Home() {
  const [certifiedCount] = useState(47); // This would be dynamic in production

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative text-white section-padding overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/pillowfitting.png)' }}
        />

        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/95 via-secondary-600/90 to-secondary-700/85" />

        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Do You Want <span className="text-primary-400">More Patients</span>?
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Patient acquisition is expensive and unpredictable. We make it simple—and profitable. Download our FREE case study showing how chiropractors are using pillow fittings to get 3-5 new patients every month while generating $1,500+ in revenue that covers their marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a href="#calculator" className="bg-primary-400 text-white hover:bg-primary-500 font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-xl hover:shadow-2xl text-lg">
                Calculate Your ROI
              </a>
              <a href="#book-demo" className="bg-white hover:bg-gray-100 text-secondary-500 font-semibold py-4 px-8 rounded-lg border-2 border-white transition-all duration-200 text-lg">
                Book a Demo Call
              </a>
            </div>
            <p className="text-gray-200 text-sm">
              Join <span className="font-bold text-white">{certifiedCount} chiropractors</span> who've stopped gambling on marketing and started using a system that works.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              You're Spending Money on Ads. But Where Are the Patients?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Facebook ads. Google ads. Direct mail. You're dropping $500, $1,000, even $2,000/month trying to get people through the door. Some months it works. Most months you're wondering if it's even worth it.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              And even when someone books a consultation, half of them ghost or never convert to regular care.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-red-500 text-4xl mb-4">💸</div>
              <h3 className="font-bold text-xl mb-2">Wasted Ad Spend</h3>
              <p className="text-gray-600">Inconsistent results from expensive marketing campaigns that don't convert</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-red-500 text-4xl mb-4">👻</div>
              <h3 className="font-bold text-xl mb-2">No-Show Appointments</h3>
              <p className="text-gray-600">Free consultations attract tire-kickers, not committed patients</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-red-500 text-4xl mb-4">📉</div>
              <h3 className="font-bold text-xl mb-2">Unpredictable Revenue</h3>
              <p className="text-gray-600">Calendar gaps and feast-or-famine patient flow</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl font-semibold text-gray-900">
              What if your marketing actually paid for itself—before anyone even became a patient?
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Introducing Perfect Pillow: The Lead Magnet That Funds Its Own Acquisition
            </h2>
            <div className="bg-primary-50 border-l-4 border-primary-400 p-6 rounded-r-lg mb-8">
              <p className="text-lg text-gray-800 leading-relaxed">
                <strong className="text-secondary-500">Here's how it works:</strong> You run ads (or we run them for you) offering $49 pillow fittings—waived with purchase. People book because they have neck pain, back pain, terrible sleep. You spend 15 minutes fitting them using our proven protocol. <strong>75% buy a pillow on the spot.</strong> You make $100-150 per sale. That covers your ad spend.
              </p>
              <p className="text-lg text-gray-800 leading-relaxed mt-4">
                But here's the real win: <strong className="text-secondary-500">20% of those pillow customers become regular patients</strong> worth $2,000-$5,000+ in lifetime value.
              </p>
            </div>
            <div className="bg-gradient-to-r from-primary-400 to-primary-500 text-white p-8 rounded-lg text-center shadow-xl">
              <p className="text-2xl font-bold">
                Your pillow revenue pays for the ads.<br />
                Your patient conversions are pure profit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Math Section */}
      <section className="section-padding bg-gradient-to-br from-secondary-500 to-secondary-700 text-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How 4 Pillow Fittings Per Week Turns Into 48 New Patients Per Year
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-secondary-600 p-6 rounded-lg border border-secondary-400">
                <div className="text-primary-300 font-semibold mb-2">Monthly Fittings</div>
                <div className="text-3xl font-bold mb-2">16 fittings</div>
                <div className="text-gray-300 text-sm">4 fittings/week × 4 weeks</div>
              </div>

              <div className="bg-secondary-600 p-6 rounded-lg border border-secondary-400">
                <div className="text-primary-300 font-semibold mb-2">Pillow Sales (75%)</div>
                <div className="text-3xl font-bold mb-2">12 sales</div>
                <div className="text-gray-300 text-sm">12 × $125 margin = $1,500/month</div>
              </div>

              <div className="bg-secondary-600 p-6 rounded-lg border border-secondary-400">
                <div className="text-primary-300 font-semibold mb-2">Patient Conversions (20%)</div>
                <div className="text-3xl font-bold mb-2">3 new patients/month</div>
                <div className="text-gray-300 text-sm">36 new patients per year</div>
              </div>

              <div className="bg-secondary-600 p-6 rounded-lg border border-secondary-400">
                <div className="text-primary-300 font-semibold mb-2">Patient LTV</div>
                <div className="text-3xl font-bold mb-2">$3,000 average</div>
                <div className="text-gray-300 text-sm">36 × $3,000 = $108,000/year</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary-400 to-primary-500 p-8 rounded-lg text-center shadow-2xl">
              <div className="text-sm font-semibold mb-2 uppercase tracking-wide">Annual Impact</div>
              <div className="text-5xl font-bold mb-4">$108,000</div>
              <div className="text-xl mb-4">in patient lifetime value</div>
              <div className="border-t border-primary-300 pt-4 mt-4">
                <p className="text-lg">
                  Plus $18,000 in annual pillow revenue that covers your marketing spend
                </p>
              </div>
            </div>

            <p className="text-center text-xl mt-8 text-primary-200">
              <strong className="text-white">You're acquiring patients for free.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            How It Works
          </h2>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="bg-primary-400 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4">Get Certified</h3>
                <p className="text-gray-600 leading-relaxed">
                  Learn our 15-minute fitting protocol, get access to wholesale pillows at 40-60% off retail, and receive all marketing materials
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary-400 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4">Start Booking Fittings</h3>
                <p className="text-gray-600 leading-relaxed">
                  Use our proven $49 offer (waived with purchase) to fill your calendar with qualified leads who already have pain
                </p>
              </div>

              <div className="text-center">
                <div className="bg-primary-400 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4">We Drive the Leads</h3>
                <p className="text-gray-600 leading-relaxed">
                  Plug into our done-for-you ads or use our templates to consistently generate fittings every single week
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continue with more sections... */}
      <CaseStudySection />
      <WhyThisWorksSection />
      <WhatYouGetSection />
      <SocialProofSection certifiedCount={certifiedCount} />
      <MarketingServicesSection />
      <ROICalculatorSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
}

// Separate components for cleaner code
function CaseStudySection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 p-8 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Case Study</h2>
              <p className="text-gray-100 text-xl">Dr. Sarah Mitchell's First 90 Days</p>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-400 mb-2">$4,200</div>
                  <div className="text-gray-600">Pillow Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-400 mb-2">11</div>
                  <div className="text-gray-600">New Regular Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-400 mb-2">$33K</div>
                  <div className="text-gray-600">Patient LTV Generated</div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start mb-8">
                <img
                  src="/sarah.webp"
                  alt="Dr. Sarah Mitchell"
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary-400 shadow-lg flex-shrink-0"
                />
                <div className="border-l-4 border-primary-400 pl-6 flex-1">
                  <p className="text-lg text-gray-700 italic mb-4">
                    "I was skeptical about 'selling pillows,' but this isn't about pillows. It's about having a low-barrier offer that gets the right people in the door. My patient base has grown more in 3 months than it did all of last year."
                  </p>
                  <p className="font-semibold text-gray-900">
                    — Dr. Sarah Mitchell, Charlotte, NC
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold mb-4">Month-by-Month Breakdown:</h4>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between">
                    <span>Month 1: 8 fittings → 6 pillow sales → 1 patient conversion</span>
                    <span className="font-semibold">$750 + 1 patient</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Month 2: 14 fittings → 11 pillow sales → 3 patient conversions</span>
                    <span className="font-semibold">$1,375 + 3 patients</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Month 3: 18 fittings → 14 pillow sales → 7 patient conversions</span>
                    <span className="font-semibold">$2,075 + 7 patients</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyThisWorksSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Why Pillow Fittings Convert 3X Better Than Free Consultations
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Free consultations cost you money and time. Pillow fittings generate revenue AND better patient conversions.
        </p>
        
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex gap-6 items-start bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-400">
            <div className="flex-shrink-0 bg-primary-100 rounded-full w-12 h-12 flex items-center justify-center text-primary-400 text-2xl font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Self-Qualified Leads</h3>
              <p className="text-gray-700">
                They're already in pain. They're already looking for solutions. They're already willing to spend money. These aren't tire-kickers—they're buyers.
              </p>
            </div>
          </div>


          <div className="flex gap-6 items-start bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-400">
            <div className="flex-shrink-0 bg-primary-100 rounded-full w-12 h-12 flex items-center justify-center text-primary-400 text-2xl font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Immediate Trust Builder</h3>
              <p className="text-gray-700">
                They walk out with a tangible product that improves their sleep that night. You're not asking them to "trust the process"—they feel results immediately.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-400">
            <div className="flex-shrink-0 bg-primary-100 rounded-full w-12 h-12 flex items-center justify-center text-primary-400 text-2xl font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Perfect Conversation Starter</h3>
              <p className="text-gray-700">
                15 minutes fitting a pillow = natural opportunity to discuss neck pain, posture, spinal health. No awkward "let me pitch you adjustments" moment.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-400">
            <div className="flex-shrink-0 bg-primary-100 rounded-full w-12 h-12 flex items-center justify-center text-primary-400 text-2xl font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Economics That Make Sense</h3>
              <p className="text-gray-700">
                Free consultations cost you money and time. Pillow fittings generate $100-150 margin even if they never book an adjustment.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-400">
            <div className="flex-shrink-0 bg-primary-100 rounded-full w-12 h-12 flex items-center justify-center text-primary-400 text-2xl font-bold">
              5
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Low Commitment Entry Point</h3>
              <p className="text-gray-700">
                $49 fitting (waived with purchase) is psychologically easier than committing to a care plan or package. You're removing the biggest barrier to entry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatYouGetSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What's Included in Certification
        </h2>
        
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="text-5xl font-bold text-primary-400 mb-2">$3,997</div>
              <div className="text-gray-600">One-time certification fee</div>
              <div className="text-sm text-gray-500 mt-2">or 3 payments of $1,399</div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Complete Fitting Protocol</h4>
                  <p className="text-gray-600 text-sm">Step-by-step assessment system proven to fit patients in 15 minutes</p>
                </div>
              </div>


              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Video Training + Live Certification</h4>
                  <p className="text-gray-600 text-sm">Self-paced learning plus live sessions with expert trainers</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Perfect Pillow Certified Credential</h4>
                  <p className="text-gray-600 text-sm">Badge, certificate, and branding materials for your practice</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Wholesale Pillow Portal Access</h4>
                  <p className="text-gray-600 text-sm">Save 40-60% vs retail on approved pillow vendors</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Marketing Templates Library</h4>
                  <p className="text-gray-600 text-sm">Proven ad copy, landing pages, and email sequences</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-primary-400 text-2xl">✓</div>
                <div>
                  <h4 className="font-bold mb-1">Private Community Access</h4>
                  <p className="text-gray-600 text-sm">Connect with other certified chiropractors, share wins, get support</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-200 mt-8 pt-8 text-center">
              <p className="text-gray-600 mb-2">Annual Renewal: <span className="font-bold text-gray-900">$697/year</span></p>
              <p className="text-sm text-gray-500">Maintains certification status and wholesale portal access</p>
            </div>
            
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200 rounded-lg p-6 mt-8">
              <div className="flex items-start gap-3">
                <div className="text-3xl">🎯</div>
                <div>
                  <h4 className="font-bold text-lg mb-2">90-Day Money-Back Guarantee</h4>
                  <p className="text-gray-700">
                    Generate $4,000 in pillow revenue in your first 90 days or we'll refund your certification fee and let you keep all the materials.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <a href="#book-demo" className="btn-primary inline-block text-lg">
                Book Your Demo Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProofSection({ certifiedCount }) {
  const testimonials = [
    {
      quote: "In month 3, I did more pillow fittings than I expected for the entire quarter. The system just works.",
      author: "Dr. Michael Chen",
      location: "Portland, OR",
      metric: "22 fittings/month"
    },
    {
      quote: "I've tried every lead magnet out there. This is the first one that actually pays for itself before they even become a patient.",
      author: "Dr. Jennifer Ross",
      location: "Austin, TX",
      metric: "$2,100 avg monthly pillow revenue"
    },
    {
      quote: "The conversion rate is incredible. These people already have pain and they're already spending money. They're pre-qualified.",
      author: "Dr. David Park",
      location: "Denver, CO",
      metric: "28% patient conversion rate"
    }
  ];
  
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join {certifiedCount} Certified Chiropractors
          </h2>
          <p className="text-xl text-gray-600">
            Real results from real practices just like yours
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-primary-400">
              <div className="text-primary-400 text-4xl mb-4">"</div>
              <p className="text-gray-700 mb-6 italic">{testimonial.quote}</p>
              <div className="border-t pt-4">
                <p className="font-bold">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
                <p className="text-sm text-primary-400 font-semibold mt-2">{testimonial.metric}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarketingServicesSection() {
  return (
    <section className="section-padding bg-secondary-500 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't Want to Run Ads? We'll Do It For You.
          </h2>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            The system works. But only if people know about it. Most chiropractors don't fail because of the fitting process—they fail because they don't consistently drive leads.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* DIY Tier */}
          <div className="bg-secondary-600 p-8 rounded-xl border-2 border-secondary-400">
            <h3 className="text-2xl font-bold mb-4">DIY Marketing Kit</h3>
            <div className="text-4xl font-bold mb-6 text-primary-400">$297<span className="text-lg text-gray-400">/month</span></div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-primary-400 flex-shrink-0">✓</span>
                <span>Proven ad templates (copy + creative)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-400 flex-shrink-0">✓</span>
                <span>Landing page templates</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-400 flex-shrink-0">✓</span>
                <span>Email automation sequences</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-400 flex-shrink-0">✓</span>
                <span>Monthly group strategy call</span>
              </li>
            </ul>
            
            <p className="text-gray-400 text-sm">
              Perfect if you have time to manage your own ads and want the templates to do it right
            </p>
          </div>


          {/* DFY Tier */}
          <div className="bg-gradient-to-br from-primary-400 to-primary-500 p-8 rounded-xl border-2 border-white relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-secondary-500 text-white px-4 py-1 rounded-full text-sm font-bold">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-bold mb-4">Done-For-You Marketing</h3>
            <div className="text-4xl font-bold mb-2">$1,997<span className="text-lg text-white/80">/month</span></div>
            <div className="text-sm text-white/80 mb-6">+ $1,500 setup fee</div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-white flex-shrink-0">✓</span>
                <span>We run your local Facebook/Instagram ads</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white flex-shrink-0">✓</span>
                <span>We manage creative, copy, testing, optimization</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white flex-shrink-0">✓</span>
                <span>We build & host your landing pages</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white flex-shrink-0">✓</span>
                <span>Monthly reporting + strategy calls</span>
              </li>
              <li className="flex gap-3 font-bold">
                <span className="text-white flex-shrink-0">✓</span>
                <span>Minimum 12 pillow fittings/month guaranteed or we work for free</span>
              </li>
            </ul>
            
            <p className="text-white/90 text-sm">
              We handle everything. You just show up and do the fittings.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-100 mb-6">Marketing services available to certified members only</p>
          <a href="/marketing" className="bg-primary-400 text-white hover:bg-primary-500 font-semibold py-3 px-8 rounded-lg transition-all inline-block">
            Learn More About Marketing Services
          </a>
        </div>
      </div>
    </section>
  );
}

function ROICalculatorSection() {
  const [fittings, setFittings] = useState(4);
  const [ltv, setLTV] = useState(3000);
  const [adSpend, setAdSpend] = useState(800);
  
  const monthlyFittings = fittings * 4;
  const pillowSales = Math.round(monthlyFittings * 0.75);
  const pillowRevenue = pillowSales * 125;
  const patientConversions = Math.round(monthlyFittings * 0.2);
  const monthlyPatientValue = patientConversions * ltv;
  const annualPatientValue = monthlyPatientValue * 12;
  const annualPillowRevenue = pillowRevenue * 12;
  const annualAdSpend = adSpend * 12;
  const netRevenue = annualPatientValue + annualPillowRevenue - annualAdSpend;
  
  return (
    <section id="calculator" className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Calculate Your ROI
          </h2>
          <p className="text-center text-gray-600 mb-12">
            See what Perfect Pillow could generate for your practice
          </p>
          
          <div className="bg-white rounded-xl shadow-2xl p-8 md:p-12">
            <div className="space-y-8">
              {/* Input Sliders */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Pillow Fittings Per Week: <span className="text-primary-600">{fittings}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={fittings}
                  onChange={(e) => setFittings(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1/week</span>
                  <span>10/week</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Patient Lifetime Value: <span className="text-primary-600">${ltv.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="500"
                  value={ltv}
                  onChange={(e) => setLTV(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$1,000</span>
                  <span>$10,000</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Current Monthly Ad Spend: <span className="text-primary-600">${adSpend.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="3000"
                  step="100"
                  value={adSpend}
                  onChange={(e) => setAdSpend(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$0</span>
                  <span>$3,000</span>
                </div>
              </div>
            </div>
            
            {/* Results */}
            <div className="mt-12 pt-8 border-t-2 border-gray-200">
              <h3 className="text-2xl font-bold text-center mb-8">Your Projected Annual Impact</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Pillow Revenue</div>
                  <div className="text-3xl font-bold text-primary-400">${annualPillowRevenue.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 mt-1">{pillowSales} sales/month × $125 margin</div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Patient Lifetime Value</div>
                  <div className="text-3xl font-bold text-primary-400">${annualPatientValue.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 mt-1">{patientConversions * 12} new patients × ${ltv.toLocaleString()} LTV</div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-sm text-gray-600 mb-2">Annual Ad Spend</div>
                  <div className="text-3xl font-bold text-gray-700">-${annualAdSpend.toLocaleString()}</div>
                  <div className="text-xs text-gray-500 mt-1">${adSpend}/month × 12 months</div>
                </div>

                <div className="bg-gradient-to-br from-primary-400 to-primary-500 p-6 rounded-lg text-white">
                  <div className="text-sm mb-2">Net Annual Revenue</div>
                  <div className="text-4xl font-bold">${netRevenue.toLocaleString()}</div>
                  <div className="text-xs mt-1 opacity-90">Pillow + Patients - Ad Spend</div>
                </div>
              </div>

              <div className="bg-secondary-500 text-white p-6 rounded-lg text-center">
                <p className="text-lg mb-4">
                  <strong>Break-even on certification:</strong> After {Math.ceil(3997 / (pillowRevenue - adSpend))} months of pillow sales
                </p>
                <a href="#book-demo" className="bg-primary-400 text-white hover:bg-primary-500 font-semibold py-3 px-8 rounded-lg inline-block transition-all">
                  Let's Make This Real - Book a Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    {
      question: "I'm not a salesperson. Will I have to 'sell' pillows?",
      answer: "No. The fitting process IS the sales process. You're solving a problem (poor sleep, neck pain) with a solution (the right pillow). If you can assess a patient's spine, you can fit them for a pillow. It's clinical, not sales-y."
    },
    {
      question: "What if my market is too small?",
      answer: "Our lowest-performing certified chiropractor does 3 fittings/week in a town of 25,000 people. The demand for better sleep is universal. If you have patients with neck and back pain, you have a market for pillow fittings."
    },
    {
      question: "How long before I break even on the certification?",
      answer: "At an average $125 margin per pillow, you break even after 32 pillow sales. Most practices hit this in 60-90 days. The real value isn't the pillows—it's the patient conversions that happen as a result."
    },
    {
      question: "Do I need to stock inventory?",
      answer: "No. You can order through our portal as needed, or keep 2-3 of the most common pillow types on hand. Many chiropractors start with zero inventory and order after the fitting."
    },
    {
      question: "What if I already offer other wellness services?",
      answer: "Perfect. Pillow fittings complement adjustments, massage, acupuncture—they don't compete. In fact, they often lead to cross-selling opportunities for your other services."
    },
    {
      question: "How much time does each fitting take?",
      answer: "15 minutes once you're trained. It's designed to be efficient so you can fit multiple appointments into your day without disrupting your schedule."
    },
    {
      question: "What if they don't buy a pillow?",
      answer: "You still collect the $49 fitting fee. But 75% of people buy once they see the improvement in comfort during the fitting process."
    },
    {
      question: "What if they don't convert to regular patients?",
      answer: "Then you still made $100-150 profit on the pillow sale, which helps offset your marketing costs. The patient conversions are the bonus, not the baseline."
    }
  ];
  
  return (
    <section id="faq" className="section-padding">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-lg pr-8">{faq.question}</span>
                  <span className="text-2xl text-primary-400 flex-shrink-0">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section id="book-demo" className="section-padding bg-gradient-to-br from-secondary-500 to-secondary-700 text-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Turn Your Marketing Into a Profit Center?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Book a 30-minute demo call and we'll show you exactly how Perfect Pillow works for your practice
          </p>

          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-8 mb-8">
            <p className="text-lg mb-4">On this call, we'll:</p>
            <ul className="text-left max-w-lg mx-auto space-y-2">
              <li className="flex gap-3">
                <span className="text-primary-300 flex-shrink-0">✓</span>
                <span>Walk through the complete fitting protocol</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-300 flex-shrink-0">✓</span>
                <span>Show you real chiropractor results and case studies</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-300 flex-shrink-0">✓</span>
                <span>Calculate your specific ROI based on your practice</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary-300 flex-shrink-0">✓</span>
                <span>Answer all your questions about implementation</span>
              </li>
            </ul>
          </div>

          <a
            href="https://calendly.com/perfectpillow/demo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary-400 text-white hover:bg-primary-500 font-bold py-4 px-12 rounded-lg text-xl transition-all shadow-2xl hover:shadow-3xl"
          >
            Book Your Demo Call Now
          </a>

          <p className="text-sm text-gray-200 mt-6">
            No pressure. No hard sell. Just a real conversation about whether this fits your practice.
          </p>
        </div>
      </div>
    </section>
  );
}
