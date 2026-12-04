import { useState } from 'react';
import { ArrowDown, ArrowUpRight, ExternalLink, Mail, Phone } from 'lucide-react';
import {
  AUTHOR_INFO,
  AUTOBIOGRAPHY_CHAPTERS,
  BLOG_PHOTOS,
  BlogPhoto,
} from './data/autobiography';
import { ResilientImage } from './components/ResilientImage';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPhotoById = (photoId: string) => {
    const idx = BLOG_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const getPhotoById = (photoId: string): BlogPhoto | undefined =>
    BLOG_PHOTOS.find((p) => p.id === photoId);

  const heroPhoto = BLOG_PHOTOS[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#E4E2DC]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-xl font-editorial font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          >
            Diana Rose
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4F4D48]"
          >
            <a
              href="#story"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Story
            </a>
            <a
              href="#chapters"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Chapters
            </a>
            <a
              href="#photos"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Photos
            </a>
            <a
              href="#contact"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#171717] rounded-lg hover:bg-[#C81E3A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C81E3A]"
            >
              Connect
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section className="max-w-[1140px] mx-auto px-6 md:px-10 pt-10 pb-12 md:pt-16 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-[#63615C] tracking-wide">
                  Autobiography Blog · {AUTHOR_INFO.birthPlace}
                </p>

                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.25rem] font-editorial font-semibold leading-[1.1] tracking-tight text-[#171717] text-balance">
                  {AUTHOR_INFO.blogTitle}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4F4D48]">
                  <span className="font-medium text-[#171717]">By {AUTHOR_INFO.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>Born {AUTHOR_INFO.birthDate}</span>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#4F4D48] max-w-[54ch]">
                  A personal story filled with challenges, lessons, dreams, and faith—honoring family, friendship, quiet moments in nature, and trusting God with every chapter ahead.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C81E3A] text-white text-sm font-medium hover:bg-[#A61730] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Read My Story
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#photos"
                  className="text-sm font-medium text-[#171717] hover:text-[#C81E3A] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  View Photo Moments
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative block w-full h-[380px] sm:h-[460px] lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E4E2DC] bg-[#EFECE6] text-left focus-visible:outline-2 focus-visible:outline-[#C81E3A]"
              >
                <ResilientImage
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  title={heroPhoto.context}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6">
                  <p className="text-xs text-[#E7E4DC]">{heroPhoto.context}</p>
                  <p className="mt-1 text-base font-editorial font-medium text-white">
                    {heroPhoto.caption}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 4-Column Summary Strip Below Hero */}
          <div className="mt-12 pt-8 border-t border-[#E4E2DC] grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-base font-editorial font-semibold text-[#171717]">
                {AUTHOR_INFO.birthDate}
              </p>
              <p className="text-xs text-[#63615C] mt-1">Date of Birth</p>
            </div>
            <div>
              <p className="text-base font-editorial font-semibold text-[#171717]">
                Lubao, Pampanga
              </p>
              <p className="text-xs text-[#63615C] mt-1">Hometown</p>
            </div>
            <div>
              <p className="text-base font-editorial font-semibold tabular-nums text-[#C81E3A]">
                05 Chapters
              </p>
              <p className="text-xs text-[#63615C] mt-1">Life &amp; Reflections</p>
            </div>
            <div>
              <p className="text-base font-editorial font-semibold tabular-nums text-[#171717]">
                06 Moments
              </p>
              <p className="text-xs text-[#63615C] mt-1">Personal Photos</p>
            </div>
          </div>
        </section>

        {/* Autobiography Essay Body */}
        <section id="story" className="border-t border-[#E4E2DC] py-16 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Chapter Index Sidebar */}
              <aside id="chapters" className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                <div>
                  <p className="text-xs font-medium text-[#63615C]">Table of Chapters</p>
                  <h2 className="mt-1.5 text-2xl font-editorial font-semibold text-[#171717]">
                    Chapters of the Journey
                  </h2>
                </div>

                <nav aria-label="Autobiography chapters" className="divide-y divide-[#E4E2DC] border-y border-[#E4E2DC]">
                  {AUTOBIOGRAPHY_CHAPTERS.map((chapter) => (
                    <a
                      key={chapter.id}
                      href={`#${chapter.id}`}
                      className="flex items-baseline gap-3.5 py-3.5 text-sm text-[#4F4D48] hover:text-[#C81E3A] transition-colors"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#8C8982]">
                        {chapter.number}.
                      </span>
                      <span className="font-medium">{chapter.title}</span>
                    </a>
                  ))}
                </nav>

                <p className="text-xs leading-relaxed text-[#63615C]">
                  “I believe that God has a purpose for every chapter. No matter how difficult the journey becomes, I will continue moving forward.”
                </p>
              </aside>

              {/* Main Reading Column */}
              <article className="lg:col-span-8 space-y-16">
                {AUTOBIOGRAPHY_CHAPTERS.map((chapter, chapterIdx) => {
                  const chapterPhotos = (chapter.photoIds ?? [])
                    .map(getPhotoById)
                    .filter((p): p is BlogPhoto => Boolean(p));

                  return (
                    <section
                      key={chapter.id}
                      id={chapter.id}
                      className={chapterIdx > 0 ? 'pt-14 border-t border-[#E4E2DC]' : ''}
                    >
                      <div className="max-w-[65ch]">
                        <p className="text-xs font-mono tabular-nums text-[#C81E3A]">
                          Chapter {chapter.number}
                        </p>
                        <h3 className="mt-2 text-2xl sm:text-3xl font-editorial font-semibold text-[#171717] tracking-tight text-balance">
                          {chapter.title}
                        </h3>

                        <div className="mt-6 space-y-5 text-[16px] sm:text-[17px] leading-[1.8] text-[#2B2A27]">
                          {chapter.paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </div>

                      {chapterPhotos.length > 0 && (
                        <div
                          className={`mt-9 grid gap-5 ${
                            chapterPhotos.length === 1
                              ? 'grid-cols-1 max-w-xl'
                              : chapterPhotos.length === 2
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1 sm:grid-cols-3'
                          }`}
                        >
                          {chapterPhotos.map((photo) => (
                            <figure key={photo.id} className="group">
                              <button
                                type="button"
                                onClick={() => openPhotoById(photo.id)}
                                className="block w-full rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-[#C81E3A]"
                              >
                                <div className="aspect-[4/3] w-full overflow-hidden">
                                  <ResilientImage
                                    src={photo.src}
                                    alt={photo.alt}
                                    title={photo.context}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                  />
                                </div>
                              </button>
                              <figcaption className="mt-2.5 text-xs leading-relaxed text-[#63615C]">
                                {photo.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </article>
            </div>
          </div>
        </section>

        {/* Photo Moments Gallery */}
        <section id="photos" className="border-t border-[#E4E2DC] bg-[#F3F1EC]/60 py-16 md:py-24">
          <div className="max-w-[1140px] mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
              <div>
                <p className="text-xs font-medium text-[#63615C]">Life in Pictures</p>
                <h2 className="mt-1.5 text-3xl font-editorial font-semibold tracking-tight text-[#171717]">
                  Moments Along the Way
                </h2>
              </div>
              <p className="text-xs text-[#63615C]">Click any photograph to view full size</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLOG_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left bg-white border border-[#E4E2DC] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#C81E3A]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      title={photo.context}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#63615C]">{photo.context}</p>
                    <p className="mt-1.5 text-sm font-medium text-[#171717] leading-snug group-hover:text-[#C81E3A] transition-colors">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Author & Contact Section */}
        <section id="contact" className="border-t border-[#E4E2DC] py-16 md:py-24 bg-white">
          <div className="max-w-[1140px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#63615C]">About the Author</p>
                <h2 className="mt-2 text-3xl font-editorial font-semibold tracking-tight text-[#171717]">
                  {AUTHOR_INFO.author}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4F4D48] max-w-[42ch]">
                  Thank you for reading my story. Feel free to reach out or connect with me through any of the channels listed here.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`tel:${AUTHOR_INFO.phone}`}
                  className="flex items-start justify-between gap-4 p-5 rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#C81E3A] transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#63615C]">Phone</p>
                    <p className="mt-1 text-sm font-mono font-medium tabular-nums text-[#171717]">
                      {AUTHOR_INFO.phone}
                    </p>
                  </div>
                  <Phone className="w-4 h-4 text-[#63615C] shrink-0 mt-0.5" />
                </a>

                <a
                  href={`mailto:${AUTHOR_INFO.email}`}
                  className="flex items-start justify-between gap-4 p-5 rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#C81E3A] transition-colors min-w-0"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#63615C]">Gmail</p>
                    <p className="mt-1 text-sm font-medium text-[#171717] truncate">
                      {AUTHOR_INFO.email}
                    </p>
                  </div>
                  <Mail className="w-4 h-4 text-[#63615C] shrink-0 mt-0.5" />
                </a>

                <a
                  href={AUTHOR_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between gap-4 p-5 rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#C81E3A] transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#63615C]">Instagram</p>
                    <p className="mt-1 text-sm font-medium text-[#171717]">
                      {AUTHOR_INFO.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#63615C] shrink-0 mt-0.5" />
                </a>

                <a
                  href={AUTHOR_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between gap-4 p-5 rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] hover:border-[#C81E3A] transition-colors"
                >
                  <div>
                    <p className="text-xs text-[#63615C]">Facebook</p>
                    <p className="mt-1 text-sm font-medium text-[#171717]">
                      View Profile
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#63615C] shrink-0 mt-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-[#E4E2DC] bg-[#FAF9F6] py-10">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#63615C]">
          <p>
            {AUTHOR_INFO.blogTitle} · {AUTHOR_INFO.author}
          </p>
          <a
            href="#top"
            className="font-medium text-[#171717] hover:text-[#C81E3A] transition-colors whitespace-nowrap"
          >
            Back to Top
          </a>
        </div>
      </footer>

      <LightboxModal
        photos={BLOG_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
