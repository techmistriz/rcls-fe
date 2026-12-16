"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { DotsRow } from "@/src/components/ui/DotsRow";
import MouseParallax from "../ui/MouseParallax";
import { useEvents } from "@/src/hooks/useEvents";
import { EVENT_CONFIG } from "@/src/config/event";
import Link from "next/link";

const BANNER_BG = "#005C99";
const BANNER_LOGO = "/RCLS-Logo-2026.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;

const buttonItem = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function Banner() {
  const { events, loading } = useEvents();

  const event = events?.[0];

  const handleNavigationClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#") || window.location.pathname !== "/") {
      return;
    }

    const sectionId = href.split("#")[1];
    const target = document.getElementById(sectionId);

    if (!target) return;

    event.preventDefault();

    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, "", href);
    }

    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 88;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  // Mobile: buttons are wider (max-sm:max-w-[260px]) and easier to tap.
  const buttonClass =
    "group inline-flex h-[54px] w-full max-w-[200px] items-center justify-center gap-2 rounded-[6px] border border-transparent bg-[#C62027] px-3 font-archivo text-[14px] font-bold uppercase text-white shadow-sm transition-all duration-300 hover:border-[#CCA300] hover:bg-white hover:text-[#CCA300] hover:shadow-lg max-sm:max-w-[260px] max-sm:active:scale-[0.98] sm:h-[60px] sm:w-auto sm:max-w-none sm:px-6 sm:text-[14px]";

  return (
    <section
      style={{ backgroundColor: BANNER_BG }}
      className="relative mt-[88px] flex min-h-[560px] w-full items-center justify-center overflow-hidden max-lg:min-h-[540px] max-md:min-h-[600px] max-md:py-[40px] max-sm:min-h-[520px] max-sm:items-start max-sm:pb-[32px] max-sm:pt-0"
    >
      {/* Corner Blob */}
      <svg
        aria-hidden="true"
        viewBox="0 0 312 300"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute left-0 top-0 z-[2] h-auto w-[312px] min-[768px]:max-[1499px]:w-[260px] max-lg:w-[220px] max-md:hidden"
      >
        <path
          d="M0,0 H312 C285,45 230,78 180,80 C140,82 108,95 108,140 C108,210 70,290 0,300 Z"
          fill="white"
          fillOpacity="0.05"
        />
      </svg>

      {/* Circle */}
      <div className="pointer-events-none absolute left-[12.3%] top-[-1%] z-[1] h-[218px] w-[218px] overflow-hidden rounded-full opacity-[0.6] min-[768px]:max-[1499px]:left-[9.3%] max-lg:top-[5%] max-md:left-[40px] max-md:top-[4%] max-md:h-[150px] max-md:w-[150px] max-sm:left-[-55px] max-sm:top-[3%] max-sm:h-[130px] max-sm:w-[130px] max-sm:opacity-[0.45]">
        <Image
          src="/images/red-circle-shape.png"
          alt=""
          fill
          className="object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#e05540] via-[#8F4A9F]/90 to-[#005C99]/80" />
      </div>

      <MouseParallax
        strength={30}
        className="pointer-events-none absolute left-[13.4%] top-[38%] z-[2] text-[48px] font-light text-white/20 max-lg:left-[8%] max-lg:top-[45%] max-md:left-[5%] max-md:top-[42%] max-md:text-[30px] max-sm:left-[4%] max-sm:top-[39%] max-sm:text-[26px]"
      >
        ×
      </MouseParallax>

      {/* Pulsing Circle (right side, above triangle) */}
      <div className="pointer-events-none absolute right-[18%] top-[28%] z-[2] h-[22px] w-[22px] opacity-60 max-lg:right-[6%] max-lg:top-[14%] max-lg:h-[64px] max-lg:w-[64px] max-md:right-[4%] max-md:top-[10%] max-md:h-[48px] max-md:w-[48px] max-sm:right-[2%] max-sm:top-[6%] max-sm:h-[36px] max-sm:w-[36px] max-sm:opacity-40">
        <div className="animate-circle-breathe relative h-full w-full">
          <Image
            src="/images/circle-shape-light.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Rotating Triangle */}
      <div className="pointer-events-none absolute bottom-[18%] right-[22%] z-[2] animate-spin opacity-30 [animation-duration:12s] max-lg:right-[6%] max-md:bottom-[12%] max-md:right-[4%] max-sm:bottom-[4%] max-sm:right-[4%] max-sm:opacity-20">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 max-md:h-7 max-md:w-7 max-sm:h-6 max-sm:w-6"
        >
          <polygon
            points="20,4 36,36 4,36"
            stroke="white"
            strokeWidth="2"
            strokeOpacity="0.3"
            fill="white"
            fillOpacity="0.3"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1170px] flex-col items-center justify-center px-2 text-center max-md:px-3 max-sm:px-4">
        {/* Main logo */}
        <div className="flex w-full shrink-0 items-center justify-center">
          <Image
            src={BANNER_LOGO}
            alt={
              event?.title ||
              "Real Estate & Construction Legal Summit 2026 - 12th Annual Edition"
            }
            width={1898}
            height={1052}
            priority
            className="h-auto w-[685px] max-w-full max-lg:w-[520px] max-md:w-[400px] max-sm:w-[320px]"
          />
        </div>

        {/* Description + CTA Buttons */}
        <div className="flex w-full flex-col items-center">
          {/* Description */}
          {!EVENT_CONFIG.registrationOpen && (
            <div className="mt-2 flex min-h-[58px] w-full items-center justify-center max-sm:mb-2 max-sm:min-h-[165px]">
              {!loading && event && (
                <motion.p
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: EASE,
                    delay: 0.2,
                  }}
                  className="max-w-[720px] font-archivo text-[16px] font-normal leading-[1.65] text-white max-md:max-w-[650px] max-md:text-[15px] max-sm:max-w-[340px] max-sm:text-[16px] max-sm:leading-[1.7]"
                >
                  The 2026 Edition was a massive success and we now look forward
                  to the 2027 Edition.
                  <br />
                  In case you wish to participate in the future editions, please
                  get in touch with us.
                </motion.p>
              )}
            </div>
          )}

          {/* CTA Buttons */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: EVENT_CONFIG.registrationOpen ? 0.2 : 0.6,
                },
              },
            }}
            initial="hidden"
            animate="visible"
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 px-2 max-sm:mt-4 max-sm:px-0 sm:flex-row sm:flex-wrap sm:gap-4 sm:px-0"
          >
            {!loading && event && EVENT_CONFIG.registrationOpen && (
              <>
                <motion.div
                  variants={buttonItem}
                  className="flex w-full justify-center sm:w-auto"
                >
                  <Link
                    href="/#delegate-plans"
                    onClick={(e) =>
                      handleNavigationClick(e, "/#delegate-plans")
                    }
                    className={buttonClass}
                  >
                    <span>Register Now</span>
                  </Link>
                </motion.div>

                <motion.div
                  variants={buttonItem}
                  className="flex w-full justify-center sm:w-auto"
                >
                  <Link
                    href="/#agenda"
                    onClick={(e) => handleNavigationClick(e, "/#agenda")}
                    className={buttonClass}
                  >
                    <span>Agenda</span>
                  </Link>
                </motion.div>
              </>
            )}

            <motion.div
              variants={buttonItem}
              className="flex w-full justify-center sm:w-auto"
            >
              <Link href="/contact" className={buttonClass}>
                <span>Contact Us</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Dots */}
        <div className="dots-group mt-4 hidden translate-x-[8px] sm:translate-x-[12px] md:block md:translate-x-[55px]">
          <DotsRow className="mt-4 max-md:mt-3 max-sm:mt-6" />
          <DotsRow className="mt-3 max-sm:mt-2" />
        </div>
      </div>
    </section>
  );
}
