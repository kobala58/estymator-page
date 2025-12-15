import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

export const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section label reveal
      gsap.from(".section-label", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -40,
        duration: 1,
        ease: "power2.out"
      })

      // Content paragraphs stagger
      gsap.from(".content-paragraph", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out"
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center px-6 py-32"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Section Label */}
          <div className="section-label">
            <p className="text-sm uppercase tracking-[0.15em] text-[#FFFDF9]/40 font-medium">
              O nas
            </p>
          </div>

          {/* Content */}
          <div className="md:col-span-2 space-y-6">
            <p className="content-paragraph text-lg md:text-xl text-[#FFFDF9]/90 leading-relaxed">
              Naszym celem jest tworzenie pomostu pomiędzy światem nauki a firmami
              i instytucjami. Umożliwiamy ambitnym studentom realizację praktycznych
              projektów technologicznych - w szczególności z obszaru sztucznej
              inteligencji - już na etapie studiów.
            </p>

            <p className="content-paragraph text-lg md:text-xl text-[#FFFDF9]/90 leading-relaxed">
              Tworzymy przestrzeń, w której studenci, startupy, korporacje czy
              instytucje publiczne mogą wspólnie wypracowywać innowacyjne rozwiązania.
              Interesują nas zarówno projekty naukowe, jak i ich praktyczne zastosowania
              - dlatego łączymy oba te obszary, nadając naszym pomysłom formę gotową
              do wdrożenia.
            </p>

            <p className="content-paragraph text-lg md:text-xl text-[#FFFDF9]/90 leading-relaxed">
              Współpracujemy także z różnymi instytucjami, w tym z medycznymi, aby
              przekładać wyniki badań na konkretne usprawnienia poprawiające jakość życia.
              Dzięki nam firmy spotykają ambitnych i kreatywnych studentów, a studenci -
              pracując w interdyscyplinarnych zespołach - zdobywają kompetencje, które
              pozwalają im zakładać i rozwijać własne firmy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
