// A single, shared treatment for every owner-supplied photo on the marketing
// site. Source images vary wildly in tone, saturation, and white balance;
// routing them all through here applies one consistent editorial grade (muted
// + warm) and a brand-tinted overlay so the gallery and portrait feel curated
// and intentional rather than like a pile of random uploads.
//
// Renders an absolutely-positioned image + tint, so the caller only needs a
// `relative` wrapper that sets the aspect ratio / rounding.
export function SitePhoto({
  src,
  alt,
  imgClassName = '',
}: {
  src: string
  alt: string
  /** Extra classes for the <img> (e.g. the gallery's hover zoom). */
  imgClassName?: string
}) {
  return (
    <>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`site-photo absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
      <div className="site-photo-tint pointer-events-none absolute inset-0" />
    </>
  )
}
