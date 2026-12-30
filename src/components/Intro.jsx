import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import adidasWordmark from "../assets/adidas-wordmark.svg";
import "./Intro.css";

gsap.registerPlugin(ScrollTrigger);

function Intro() {
  const introRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: introRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,

          onLeave: () => {
            gsap.set(".homepage", {
              position: "relative",
              inset: "auto",
            });
          },

          onEnterBack: () => {
            gsap.set(".homepage", {
              position: "fixed",
              inset: 0,
            });
          },

          onLeaveBack: () => {
            gsap.set(".homepage", {
              position: "fixed",
              inset: 0,
            });
          },
        },
      });

      // 1. Права смужка
      tl.to(".stripe-three", {
        y: -window.innerHeight,
        opacity: 0,
        duration: 1,
        ease: "none",
      });

      // 2. Середня смужка
      tl.to(".stripe-two", {
        y: -window.innerHeight,
        opacity: 0,
        duration: 1,
        ease: "none",
      });

      // 3. Ліва смужка
      tl.to(".stripe-one", {
        y: -window.innerHeight,
        opacity: 0,
        duration: 1,
        ease: "none",
      });

      // 4. Поява welcome
      tl.fromTo(
        ".intro-welcome",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "none",
        },
      );

      // 5. Весь чорний екран виїжджає вгору
      tl.to(introRef.current, {
        yPercent: -100,
        duration: 1,
        ease: "none",
      });
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="intro" ref={introRef}>
      <svg
        className="intro-logo"
        viewBox="10 0 76 49"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="logo-stripe stripe-one"
          d="M10.9 39 L13.8 44 H33.4 L25.6 30.5 Z"
        />

        <path
          className="logo-stripe stripe-two"
          d="M42.9 15.5 L28.2 23.9 L39.7 44 H59.4 Z"
        />

        <path
          className="logo-stripe stripe-three"
          d="M65.6 44 H85.3 L59.9 0 L45.2 8.5 Z"
        />
      </svg>

      <div className="intro-welcome">
        <p>WELCOME TO THE WORLD OF</p>
        <img src={adidasWordmark} alt="adidas" className="intro-wordmark" />
      </div>

      <p className="intro-hint">SCROLL TO EXPLORE</p>
    </section>
  );
}

export default Intro;
