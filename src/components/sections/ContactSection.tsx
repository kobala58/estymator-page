import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

export const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1,
        ease: "power2.out"
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-32"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="contact-item text-5xl md:text-7xl font-bold text-[#FFFDF9] mb-8">
          Współpracujmy
        </h2>

        <p className="contact-item text-xl md:text-2xl text-[#FFFDF9]/60 mb-12 max-w-2xl mx-auto">
          Szukasz ambitnych studentów do realizacji projektów technologicznych?
          Skontaktuj się z nami.
        </p>

        <div className="contact-item flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-terra-500 hover:bg-terra-600 text-white px-8 py-6 text-lg"
            style={{
              transition: 'transform 0.3s cubic-bezier(0.52, 0.01, 0, 1), box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(232, 167, 132, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Skontaktuj się
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-[#FFFDF9]/20 text-[#FFFDF9] hover:bg-[#FFFDF9]/5 px-8 py-6 text-lg"
          >
            Dowiedz się więcej
          </Button>
        </div>
      </div>
    </section>
  )
}
