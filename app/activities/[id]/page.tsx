import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getActivityById, activities } from '@/lib/activities';

export async function generateStaticParams() {
  return activities.map((activity) => ({
    id: activity.id,
  }));
}

interface ActivityPageProps {
  params: { id: string };
}

export default function ActivityPage({ params }: ActivityPageProps) {
  const activity = getActivityById(params.id);

  if (!activity) {
    notFound();
  }

  const difficultyColors: Record<string, string> = {
    easy: 'bg-green-50 text-green-700',
    moderate: 'bg-amber-50 text-amber-700',
    challenging: 'bg-red-50 text-red-700',
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Image */}
      <div className="relative h-[55vh] min-h-[450px]">
        <Image
          src={activity.image}
          alt={activity.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center text-white/70 hover:text-white mb-4 transition-colors text-sm"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Activities
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-3">
              {activity.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {activity.location}
              </div>
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-amber-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {activity.rating} ({activity.reviewCount} reviews)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-6 border border-stone-100">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Duration', value: activity.duration },
                  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', label: 'Group Size', value: `Max ${activity.maxGroupSize}` },
                  { icon: 'M13 10V3L4 14h7v7l9-11h-7z', label: 'Difficulty', value: activity.difficulty },
                  { icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', label: 'Category', value: activity.category },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <svg
                      className="w-5 h-5 text-gold-600 mx-auto mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d={item.icon}
                      />
                    </svg>
                    <div className="text-xs text-stone-400 mb-1">{item.label}</div>
                    <div className="text-sm font-medium text-stone-900 capitalize">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 border border-stone-100">
              <h2 className="text-lg font-semibold text-stone-900 mb-4">
                About This Activity
              </h2>
              <p className="text-stone-600 leading-relaxed">
                {activity.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-2xl p-6 border border-stone-100">
              <h2 className="text-lg font-semibold text-stone-900 mb-4">
                Highlights
              </h2>
              <ul className="space-y-3">
                {activity.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-3 h-3 text-gold-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-stone-600 text-sm">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What's Included */}
            <div className="bg-white rounded-2xl p-6 border border-stone-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-lg font-semibold text-stone-900 mb-4">
                    Included
                  </h2>
                  <ul className="space-y-2.5">
                    {activity.included.map((item, index) => (
                      <li key={index} className="flex items-center gap-2.5 text-stone-600 text-sm">
                        <svg
                          className="w-4 h-4 text-green-500 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-stone-900 mb-4">
                    Not Included
                  </h2>
                  <ul className="space-y-2.5">
                    {activity.notIncluded.map((item, index) => (
                      <li key={index} className="flex items-center gap-2.5 text-stone-600 text-sm">
                        <svg
                          className="w-4 h-4 text-stone-300 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-stone-100 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-xs text-stone-400 uppercase tracking-wider mb-1">From</div>
                <div className="text-3xl font-semibold text-stone-900">
                  ${activity.price}
                </div>
                <div className="text-stone-500 text-sm">per person</div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-stone-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">Duration</span>
                  <span className="font-medium text-stone-900">{activity.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">Rating</span>
                  <span className="font-medium text-stone-900 flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-amber-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {activity.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">Difficulty</span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                      difficultyColors[activity.difficulty]
                    }`}
                  >
                    {activity.difficulty}
                  </span>
                </div>
              </div>

              <Link
                href={`/booking?activity=${activity.id}`}
                className="block w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-full text-center transition-colors"
              >
                Book Now
              </Link>

              <p className="text-xs text-stone-400 text-center mt-4">
                Free cancellation up to 24 hours before
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
