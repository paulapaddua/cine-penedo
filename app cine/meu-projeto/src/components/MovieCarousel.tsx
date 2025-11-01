'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { moviesMock } from '@/mocks/moviesMock'

export function MovieCarousel() {
  const router = useRouter()
  const movies = moviesMock
  const [selectedIndex, setSelectedIndex] = useState(0)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <div className="relative flex items-center gap-4">
      {/* Botão de navegação esquerdo */}
      <button
        onClick={scrollPrev}
        className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-light-purple/80 hover:text-light-purple transition-colors z-10"
        aria-label="Filme anterior"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="rotate-180"
        >
          <path d="M4 2L12 8L4 14V2Z" fill="currentColor" />
        </svg>
      </button>

      {/* Carrossel */}
      <div className="embla overflow-hidden flex-1" ref={emblaRef}>
        <div className="embla__container flex gap-6">
          {movies.map((movie, index) => {
            const isSelected = selectedIndex === index
            return (
              <div
                key={movie.id}
                className="embla__slide min-w-0 flex-[0_0_auto] w-[220px] flex flex-col items-center cursor-pointer group"
                onClick={() => router.push(`/movies/${movie.id}/sessions`)}
              >
                {/* Pôster */}
                <div
                  className={`relative w-full rounded-xl overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? 'border-2 border-light-purple'
                      : 'border-2 border-dashed border-light-purple/60'
                  }`}
                >
                  <div className="relative w-full aspect-[2/3]">
                    <Image
                      src={movie.imageUrl}
                      alt={movie.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Título */}
                <h3 className="text-white text-sm font-medium mt-3 text-center">
                  {movie.title}
                </h3>

                {/* Linha verde vertical */}
                <div className="w-0.5 h-8 bg-accent-green mt-2 mx-auto" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Botão de navegação direito */}
      <button
        onClick={scrollNext}
        className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-light-purple/80 hover:text-light-purple transition-colors z-10"
        aria-label="Próximo filme"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
        >
          <path d="M4 2L12 8L4 14V2Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  )
}
