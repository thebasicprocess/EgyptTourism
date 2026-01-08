import Image from 'next/image';
import Link from 'next/link';
import { Activity } from '@/lib/types';

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const categoryColors: Record<string, string> = {
    tour: 'bg-stone-100 text-stone-700',
    adventure: 'bg-amber-50 text-amber-700',
    cruise: 'bg-blue-50 text-blue-700',
    food: 'bg-green-50 text-green-700',
    diving: 'bg-cyan-50 text-cyan-700',
  };

  return (
    <Link href={`/activities/${activity.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 transition-all duration-300 hover:shadow-soft-lg hover:border-stone-200">
        {/* Image container */}
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={activity.image}
            alt={activity.name}
            fill
            className="object-cover img-zoom"
          />
          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span
              className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm capitalize ${
                categoryColors[activity.category] || 'bg-stone-100 text-stone-700'
              }`}
            >
              {activity.category}
            </span>
          </div>
          {/* Rating badge */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center space-x-1 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 text-amber-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-medium text-stone-700">
                {activity.rating}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-medium text-stone-900 mb-2 group-hover:text-gold-700 transition-colors line-clamp-1">
            {activity.name}
          </h3>
          <p className="text-stone-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {activity.shortDescription}
          </p>

          {/* Meta info */}
          <div className="flex items-center gap-4 text-xs text-stone-400 mb-4">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{activity.duration}</span>
            </div>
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
              <span className="line-clamp-1">{activity.location}</span>
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-100">
            <div>
              <span className="text-xl font-semibold text-stone-900">
                ${activity.price}
              </span>
              <span className="text-stone-400 text-sm ml-1">/ person</span>
            </div>
            <span className="text-sm font-medium text-gold-600 group-hover:text-gold-700 transition-colors flex items-center gap-1">
              View details
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
