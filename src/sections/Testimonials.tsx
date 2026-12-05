import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { testimonials } from '@/data/content'
import { images } from '@/data/images'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/utils/cn'

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: true })
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (!emblaApi) return
    const update = () => setSelected(emblaApi.selectedScrollSnap())
    update()
    emblaApi.on('select', update)
    emblaApi.on('reInit', update)
    return () => {
      emblaApi.off('select', update)
      emblaApi.off('reInit', update)
    }
  }, [emblaApi])

  return (
    <section className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Player reviews"
            title={
              <>
                The squad has
                <br className="hidden sm:block" /> <span className="text-gradient">spoken.</span>
              </>
            }
            description="2,800+ reviews and a 4.9 average. Here is what the community says when nobody is paying them to say it."
          />
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {images.avatars.slice(0, 5).map((avatar) => (
                <img
                  key={avatar}
                  src={avatar}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-8 w-8 rounded-full border-2 border-bg object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-amber-300 text-amber-300" />
                ))}
              </div>
              <p className="mt-0.5 text-[10px] text-ink-faint">4.9 from 2,800+ gamers</p>
            </div>
          </div>
        </div>

        <div className="relative mt-9">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="-ml-4 flex cursor-grab touch-pan-y active:cursor-grabbing">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 shrink-0 basis-[88%] pl-4 sm:basis-[60%] lg:basis-[38%]"
                >
                  <figure className="relative flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7">
                    <Quote className="absolute right-6 top-6 h-8 w-8 text-white/[0.06]" />
                    <div className="flex gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={cn(
                            'h-3.5 w-3.5',
                            index < item.rating ? 'fill-amber-300 text-amber-300' : 'text-white/15',
                          )}
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                      <img
                        src={item.avatar}
                        alt={`${item.name} avatar`}
                        loading="lazy"
                        className="h-10 w-10 rounded-full border border-white/10 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-ink">{item.name}</p>
                        <p className="truncate text-[10.5px] text-ink-faint">
                          {item.city} · {item.tag}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Go to review ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    selected === index ? 'w-7 bg-neon-gradient' : 'w-1.5 bg-white/20 hover:bg-white/40',
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition hover:bg-white/[0.08]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition hover:bg-white/[0.08]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
