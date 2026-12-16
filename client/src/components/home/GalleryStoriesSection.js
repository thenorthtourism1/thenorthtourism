// Story: WS-01 | Owner: Nazish | GalleryStoriesSection component
import Link from "next/link";

const galleryPhotos = [
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "High altitude lake reflection",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Karakoram Pass under starlight",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    alt: "Local hospitality and cup of tea",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    alt: "Tent pitched beneath Rakaposhi",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    alt: "Suspension bridge across Hunza river",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    alt: "Apricot blossom trees in spring",
  },
];

const stories = [
  {
    tag: "Cultural Journeys",
    readTime: "6 min read",
    title: "A week in Hunza",
    excerpt:
      "Apricot orchards, centuries-old stone forts, and the timeless warmth of the mountain community in autumn colors.",
  },
  {
    tag: "Road Expedition",
    readTime: "9 min read",
    title: "Driving the KKH in October",
    excerpt:
      "Essential 4x4 checklist, handling sudden pass temperature drops, and catching the golden poplar trees.",
  },
  {
    tag: "Alpine Trekking",
    readTime: "8 min read",
    title: "Fairy Meadows trek",
    excerpt:
      "Reflections beneath the towering north face of Nanga Parbat and navigating the famous jeep track with ease.",
  },
];

export default function GalleryStoriesSection() {
  return (
    <section
      className="py-20 bg-white border-y border-emerald-900/5"
      data-purpose="gallery-and-stories"
      id="gallery"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-base font-bold text-brand-primary">
            Visual Chronicles
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight mt-1 mb-3">
            Moments Across the Peaks
          </h2>
          <p className="text-brand-secondary text-base">
            Glimpses of Gilgit-Baltistan through the lenses and memoirs of
            genuine travellers.
          </p>
        </div>

        {/* 6 Gallery Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.src}
              className="h-44 rounded-2xl overflow-hidden group"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Upload Photo CTA */}
        <div className="mb-16 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2.5 px-8 min-h-[48px] rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-bold text-base transition-all shadow-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Upload your photo
          </Link>
        </div>

        {/* 3 User Story Cards */}
        <div
          id="stories"
          className="scroll-mt-28 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {stories.map((story) => (
            <article
              key={story.title}
              className="p-6 rounded-[20px] bg-[#F4FBF6] border border-emerald-100 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-base text-brand-primary font-bold mb-2">
                  <span>{story.tag}</span>
                  <span>•</span>
                  <span>{story.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-brand-ink mb-2">
                  {story.title}
                </h3>
                <p className="text-base text-brand-secondary leading-relaxed">
                  {story.excerpt}
                </p>
              </div>

              <Link
                href="/signup"
                className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-brand-primary font-semibold text-base min-h-[48px]"
              >
                <span>Read article</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        {/* Story Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2.5 px-8 min-h-[48px] rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white font-bold text-base transition-colors shadow-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
            Write your story
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-2.5 px-8 min-h-[48px] rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-bold text-base transition-all shadow-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
            View all stories
          </Link>
        </div>
      </div>
    </section>
  );
}
