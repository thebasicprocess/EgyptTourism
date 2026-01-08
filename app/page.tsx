import Image from 'next/image';
import ActivityCard from '@/components/ActivityCard';
import { activities } from '@/lib/activities';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] max-h-[900px]">
        <Image
          src="https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1600&q=80"
          alt="Egypt Pyramids at sunset"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <p className="text-white/70 text-sm uppercase tracking-widest mb-4 font-medium">
                Discover Ancient Wonders
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
                Experience the Magic of
                <span className="block mt-2 gold-gradient">Egypt</span>
              </h1>
              <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-lg">
                Explore pyramids, cruise the Nile, and uncover 5,000 years of
                history with our expertly curated experiences.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#activities"
                  className="inline-flex items-center px-8 py-4 bg-white text-stone-900 font-medium rounded-full hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Explore Activities
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-full hover:bg-white/20 transition-all duration-200 border border-white/20"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/60 rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-stone-900 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '10K+', label: 'Happy Travelers' },
              { value: '50+', label: 'Expert Guides' },
              { value: '4.9', label: 'Average Rating' },
              { value: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-stone-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-gold-600 text-sm uppercase tracking-widest mb-3 font-medium">
              Curated Experiences
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-stone-900 mb-4">
              Popular Activities
            </h2>
            <p className="text-stone-500 max-w-lg mx-auto">
              From ancient wonders to thrilling adventures, discover our most
              popular experiences in Egypt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className="fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ActivityCard activity={activity} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-gold-600 text-sm uppercase tracking-widest mb-3 font-medium">
                Why Choose Us
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-stone-900 mb-6">
                Your Journey,
                <span className="block">Our Expertise</span>
              </h2>
              <p className="text-stone-500 mb-8 leading-relaxed">
                We are passionate about sharing the wonders of Egypt with
                travelers from around the world. Our local expertise and
                commitment to excellence ensure unforgettable experiences.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    ),
                    title: 'Safe & Secure',
                    description:
                      'Your safety is our priority with comprehensive insurance and strict protocols.',
                  },
                  {
                    icon: (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    ),
                    title: 'Expert Guides',
                    description:
                      'Certified Egyptologists who bring history to life with their knowledge.',
                  },
                  {
                    icon: (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    ),
                    title: 'Best Value',
                    description:
                      'Competitive prices with no hidden fees for unbeatable experiences.',
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-gold-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {feature.icon}
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-stone-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-stone-500 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80"
                  alt="Luxor Temple"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-soft-lg max-w-xs hidden lg:block">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-stone-200 border-2 border-white"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-stone-500">+2.5k travelers</span>
                </div>
                <p className="text-sm text-stone-600">
                  "An absolutely incredible experience. Our guide was knowledgeable
                  and passionate."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200&q=80"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Ready for Your Egyptian Adventure?
          </h2>
          <p className="text-stone-300 mb-10 max-w-lg mx-auto">
            Book your tour today and start creating memories that will last a
            lifetime.
          </p>
          <a
            href="#activities"
            className="inline-flex items-center px-8 py-4 bg-white text-stone-900 font-medium rounded-full hover:bg-stone-100 transition-all duration-200 shadow-lg"
          >
            Browse All Activities
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
