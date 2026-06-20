import { useSiteText } from '../content/useSiteText'
import { SitePhoto } from './SitePhoto'

const SPANS = ['md:row-span-2', '', '', '', 'md:row-span-2', '']

function GalleryCard({ label, image, span }: { label: string; image: string; span: string }) {
  return (
    <div className={span}>
      <div className="group relative h-full min-h-[220px] overflow-hidden rounded-2xl bg-ink-soft">
        {image ? (
          <SitePhoto
            src={image}
            alt={label}
            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/60 via-ink-soft to-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
        )}
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
        <span className="absolute bottom-5 left-5 text-base uppercase tracking-[0.2em] text-paper/85">
          {label}
        </span>
      </div>
    </div>
  )
}

export function Gallery() {
  const eyebrow = useSiteText('gallery.eyebrow')
  const heading = useSiteText('gallery.heading')
  const labels = [
    useSiteText('gallery.item1'),
    useSiteText('gallery.item2'),
    useSiteText('gallery.item3'),
    useSiteText('gallery.item4'),
    useSiteText('gallery.item5'),
    useSiteText('gallery.item6'),
  ]
  const images = [
    useSiteText('gallery.image1'),
    useSiteText('gallery.image2'),
    useSiteText('gallery.image3'),
    useSiteText('gallery.image4'),
    useSiteText('gallery.image5'),
    useSiteText('gallery.image6'),
  ]

  return (
    <section id="gallery" className="grain relative bg-ink px-6 py-28 text-paper md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="mb-5 flex items-center gap-4 text-sm uppercase tracking-[0.3em] text-brand-300">
            <span className="font-display text-2xl text-brand-400/40">04</span>
            {eyebrow}
          </p>
          <h2 className="font-display text-5xl tracking-tightest md:text-6xl">{heading}</h2>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-5 md:grid-cols-3">
          {labels.map((label, i) => (
            <GalleryCard key={i} label={label} image={images[i]} span={SPANS[i]} />
          ))}
        </div>
      </div>
    </section>
  )
}
