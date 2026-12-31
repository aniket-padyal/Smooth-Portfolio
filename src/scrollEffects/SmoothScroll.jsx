// SmoothScroll.jsx
import { useEffect, useLayoutEffect, useRef } from "react"
import { useLocation } from "react-router"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const SmoothScroll = ({ children }) => {
  const { key } = useLocation() // changes on every page visit
  const lenisRef = useRef(null)
  const lastKey = useRef(key)

  useEffect(() => {
    // the browser shouldn't restore old scroll positions, every page starts at the top
    ScrollTrigger.clearScrollMemory("manual")

    const lenis = new Lenis()
    lenisRef.current = lenis

    // tell ScrollTrigger whenever Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update)

    // drive Lenis from GSAP's ticker (time is in seconds, Lenis wants ms)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // New page: jump to the top, then measure the new page's scroll animations.
  // The old page's animations have already been removed by their own components.
  useLayoutEffect(() => {
    if (lastKey.current === key) return
    lastKey.current = key

    lenisRef.current?.resize()
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    ScrollTrigger.refresh()
  }, [key])

  return children
}

export default SmoothScroll
