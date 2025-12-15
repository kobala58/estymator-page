import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef, useState, useEffect } from "react"

const firstParts = ["świat nauki", "ambitnych studentów", "akademickie innowacje"]
const secondParts = ["korporacjami", "firmami", "startupami", "projektami"]

export const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const dynamicTextRef = useRef<HTMLSpanElement>(null)

  const [firstPart, setFirstPart] = useState(firstParts[0])
  const [secondPart, setSecondPart] = useState(secondParts[0])
  const [isVisible, setIsVisible] = useState(true)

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

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)

      setTimeout(() => {
        const newFirst = firstParts[Math.floor(Math.random() * firstParts.length)]
        const newSecond = secondParts[Math.floor(Math.random() * secondParts.length)]
        setFirstPart(newFirst)
        setSecondPart(newSecond)
        setIsVisible(true)
      }, 300)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1
        ref={titleRef}
        className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[12rem] font-bold tracking-tight text-[#FFFDF9] text-center px-4"
        style={{ lineHeight: 0.95, letterSpacing: '-0.02em', fontFamily: 'var(--font-montserrat)' }}
      >
        Estymator
      </h1>
      <p
        ref={subtitleRef}
        className="mt-8 text-xl md:text-2xl text-[#FFFDF9]/60 text-center max-w-2xl"
        style={{ letterSpacing: '0.01em', fontFamily: 'var(--font-open-sans)' }}
      >
        <span
          ref={dynamicTextRef}
          className="inline-block transition-all duration-300 ease-in-out"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)'
          }}
        >
          Łączymy {firstPart} z {secondPart}
        </span>
      </p>
    </section>
  )
}
