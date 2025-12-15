import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"

export const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }
    })

    tl.from(titleRef.current, {
      opacity: 0,
      scale: 1.1,
      y: 60,
      duration: 1.4,
      delay: 0.2
    })
    .from(subtitleRef.current, {
      opacity: 0,
      y: 40,
      duration: 1,
    }, "-=0.7")
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1
        ref={titleRef}
        className="text-8xl md:text-9xl lg:text-[12rem] font-bold tracking-tight text-[#FFFDF9] text-center"
        style={{ lineHeight: 0.95, letterSpacing: '-0.02em' }}
      >
        Estymator
      </h1>
      <p
        ref={subtitleRef}
        className="mt-8 text-xl md:text-2xl text-[#FFFDF9]/60 text-center max-w-2xl"
        style={{ letterSpacing: '0.01em' }}
      >
        Łączymy świat nauki z biznesem
      </p>
    </section>
  )
}
