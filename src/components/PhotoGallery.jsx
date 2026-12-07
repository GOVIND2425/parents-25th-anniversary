import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ImagePlus, Maximize2, RotateCcw, X } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';
import { bundledPhotos, hasBundledPhotos } from '../data/photos';

export default function PhotoGallery() {
  const [previewPhotos, setPreviewPhotos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [orientations, setOrientations] = useState({});
  const fileInputRef = useRef(null);
  const previewUrlsRef = useRef([]);

  const photos = hasBundledPhotos ? bundledPhotos : previewPhotos;

  const handleImageLoad = (photoId, event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const next = naturalWidth > naturalHeight ? 'landscape' : 'portrait';
    setOrientations((prev) => (prev[photoId] === next ? prev : { ...prev, [photoId]: next }));
  };

  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length]);

  const handleFilePreview = (event) => {
    const files = Array.from(event.target.files || []).slice(0, 5);
    if (files.length === 0) return;

    previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    const nextPhotos = files.map((file, idx) => {
      const url = URL.createObjectURL(file);
      return {
        id: `preview-${idx}-${file.name}`,
        src: url,
        name: file.name,
      };
    });
    previewUrlsRef.current = nextPhotos.map((p) => p.src);
    setPreviewPhotos(nextPhotos);
  };

  const resetPreview = () => {
    previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    previewUrlsRef.current = [];
    setPreviewPhotos([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const featuredPhoto = photos[0];
  const secondaryPhotos = photos.slice(1);

  const secondaryGridClass = (() => {
    switch (secondaryPhotos.length) {
      case 1:
        return 'grid-cols-1 max-w-lg mx-auto';
      case 2:
        return 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto';
      case 3:
        return 'grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto';
      case 4:
        return 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto';
      default:
        return '';
    }
  })();

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#D6B56D] font-medium mb-3">
            Cherished Photographs
          </p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl pb-2 drop-shadow-[0_2px_16px_rgba(214,181,109,0.25)]">
            <span className="text-gold-gradient">
              {ANNIVERSARY_CONFIG.galleryHeading.replace(/\s*❤️$/, '')}
            </span>{' '}
            <span className="inline-block text-[0.65em] align-middle" aria-hidden="true">
              ❤️
            </span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D6B56D]/55" />
            <Heart className="h-4 w-4 text-[#D6B56D] fill-[#D6B56D]/35" />
            <span className="h-px w-12 bg-[#D6B56D]/55" />
          </div>
        </motion.div>

        {photos.length > 0 ? (
          <div className="space-y-8 sm:space-y-12">
            {/* Main Featured Photograph (Always Photo #1) */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={
                orientations[featuredPhoto.id] === 'landscape'
                  ? 'max-w-3xl mx-auto'
                  : 'max-w-md sm:max-w-lg mx-auto'
              }
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="group relative block w-full text-left rounded-[2rem] p-3 sm:p-4 bg-[#203650]/90 border border-[#B9A16A]/65 shadow-[0_22px_65px_rgba(0,0,0,0.48),0_0_40px_rgba(214,181,109,0.14)] transition-all duration-500 hover:border-[#D6B56D] hover:shadow-[0_28px_75px_rgba(0,0,0,0.55),0_0_55px_rgba(214,181,109,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
              >
                <div
                  className={`relative overflow-hidden rounded-[1.5rem] bg-[#0F1E31] ${
                    orientations[featuredPhoto.id] === 'landscape'
                      ? 'aspect-[4/3] sm:aspect-[16/10]'
                      : 'aspect-[3/4]'
                  }`}
                >
                  <img
                    src={featuredPhoto.src}
                    alt="Mummy and Papa — Featured Anniversary Photograph"
                    loading="eager"
                    decoding="async"
                    onLoad={(e) => handleImageLoad(featuredPhoto.id, e)}
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A2B]/80 via-transparent to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

                  {/* Featured Plaque */}
                  <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 flex items-end justify-between gap-3">
                    <div className="rounded-2xl bg-[#14263D]/90 backdrop-blur-md px-4 py-2.5 border border-[#D6B56D]/45 shadow-lg">
                      <p className="font-serif italic text-base sm:text-xl text-[#F8F3E9]">
                        {ANNIVERSARY_CONFIG.galleryCaption}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#14263D]/90 backdrop-blur-md px-3.5 py-2 text-xs font-medium text-[#D6B56D] border border-[#D6B56D]/40 shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
                      <Maximize2 className="h-3.5 w-3.5" />
                      View Portrait
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>

            {/* Secondary Photographs (Supports 0 to 4 additional photos seamlessly) */}
            {secondaryPhotos.length > 0 && (
              <div className={`grid gap-6 sm:gap-8 ${secondaryGridClass}`}>
                {secondaryPhotos.map((photo, idx) => {
                  const actualIndex = idx + 1;
                  const isLandscape = orientations[photo.id] === 'landscape';
                  return (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 28, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.7, delay: idx * 0.12 }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(actualIndex)}
                        className="group relative block w-full rounded-[1.75rem] p-2.5 sm:p-3 bg-[#203650]/88 border border-[#B9A16A]/55 shadow-[0_16px_45px_rgba(0,0,0,0.42)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B56D] hover:shadow-[0_24px_55px_rgba(0,0,0,0.5),0_0_32px_rgba(214,181,109,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
                      >
                        <div
                          className={`relative overflow-hidden rounded-[1.25rem] bg-[#0F1E31] ${
                            isLandscape ? 'aspect-[4/3]' : 'aspect-[3/4]'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={`Mummy and Papa — Memory ${actualIndex + 1}`}
                            loading="lazy"
                            decoding="async"
                            onLoad={(e) => handleImageLoad(photo.id, e)}
                            className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A2B]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#14263D]/90 border border-[#D6B56D]/45 px-3 py-1.5 text-[11px] font-medium text-[#F8F3E9] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-md">
                            <Maximize2 className="h-3 w-3 text-[#D6B56D]" />
                            Enlarge
                          </span>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Reset button shown ONLY when using local temporary preview (no bundled photos yet) */}
            {!hasBundledPhotos && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={resetPreview}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6B56D]/45 bg-[#14263D]/90 px-4 py-2 text-xs font-medium text-[#F8F3E9] hover:bg-[#1C3554] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#D6B56D]" />
                  Choose Different Preview Photos
                </button>
                <p className="mt-2 text-xs text-[#DCD3C4]/80">
                  Temporary local preview active — copy these 1–5 photos into{' '}
                  <code className="rounded bg-[#1B3352] px-1.5 py-0.5 text-[#D6B56D]">
                    src/assets/photos/
                  </code>{' '}
                  before deploying so everyone with the link sees them.
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Tasteful Empty-State Frame */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="max-w-3xl mx-auto rounded-[2rem] border border-dashed border-[#D6B56D]/55 bg-[#13253D]/90 backdrop-blur-md p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#1C3554] border border-[#D6B56D]/45 shadow-inner">
              <ImagePlus className="h-7 w-7 text-[#D6B56D]" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F8F3E9] mb-3">
              Ready for Mummy &amp; Papa&rsquo;s Real Photographs
            </h3>
            <p className="text-sm sm:text-base text-[#DCD3C4] max-w-xl mx-auto leading-relaxed">
              Add <span className="font-semibold text-[#F8F3E9]">1 to 5 real photos</span> into{' '}
              <code className="rounded bg-[#1C3554] px-2 py-0.5 text-xs sm:text-sm text-[#D6B56D]">
                src/assets/photos/
              </code>{' '}
              (for example <code className="text-xs">1.jpg</code> through{' '}
              <code className="text-xs">5.jpg</code>). The first photo becomes the featured portrait
              automatically.
            </p>

            <div className="mt-7">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFilePreview}
                className="hidden"
                id="local-photo-preview-input"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-shimmer relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C29C4F] to-[#D6B56D] px-6 py-3 text-sm font-semibold text-[#14263D] shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" />
                Preview 1–5 Real Photos Now
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && photos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091320]/90 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-[1.75rem] bg-[#14263D] p-3 sm:p-4 border border-[#D6B56D]/50 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#1C3554] text-[#F8F3E9] shadow-lg border border-[#D6B56D]/50 hover:bg-[#D6B56D] hover:text-[#14263D] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative overflow-hidden rounded-[1.25rem] bg-[#0B1726] flex items-center justify-center max-h-[76vh]">
                <img
                  src={photos[selectedIndex].src}
                  alt={`Mummy and Papa — Photo ${selectedIndex + 1}`}
                  className="max-h-[76vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-2">
                <p className="font-serif italic text-base sm:text-lg text-[#F8F3E9]">
                  {selectedIndex === 0
                    ? ANNIVERSARY_CONFIG.galleryCaption
                    : `Memory ${selectedIndex + 1} of ${photos.length} • 25 Years Together`}
                </p>

                {photos.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B56D]/45 bg-[#19304C] text-[#F8F3E9] hover:bg-[#D6B56D] hover:text-[#14263D] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B56D]/45 bg-[#19304C] text-[#F8F3E9] hover:bg-[#D6B56D] hover:text-[#14263D] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
