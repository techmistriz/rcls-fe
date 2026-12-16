import Image from "next/image";

import { GalleryIcon } from "@/src/components/icons/GalleryIcon";
import { EVENT_CONFIG } from "@/src/config/event";
import Link from "next/link";

// Change this to the path of the image shown in the screenshot
const ABOUT_IMAGE = "/RCLS-2026.png";

const buttonClass =
  "group inline-flex h-[68px] items-center justify-center gap-2 rounded-[6px] border-2 border-[#C62027] bg-[#C62027] px-[28px] font-archivo text-[16px] font-bold uppercase text-white transition-all duration-300 hover:bg-transparent hover:text-[#C62027] hover:shadow-lg max-md:h-[60px] max-md:text-[15px]";

export default function AboutSummit() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[40px] max-md:py-[32px] max-sm:py-[28px]">
      {/* Top pattern background */}
      <div className="absolute left-0 top-0 w-full">
        <Image
          src="/images/about_section_top_bg.png"
          alt=""
          width={1920}
          height={800}
          className="h-auto w-full"
        />
      </div>

      <div className="relative mx-auto max-w-[1170px] px-5 max-md:px-6 max-sm:px-4">
        <div className="relative">
          {/* Grey offset block behind the card */}
          <div className="absolute -right-[20px] bottom-[36px] top-[36px] hidden w-[50%] rounded-[10px] bg-[#dcdce3] lg:block" />

          <div className="relative grid overflow-hidden rounded-[10px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] lg:grid-cols-2">
            {/* Image */}
            {/* Image */}
            <div className="relative min-h-[320px] w-full bg-white lg:min-h-[620px]">
              <Image
                src={ABOUT_IMAGE}
                alt="Real Estate & Construction Legal Summit 2026"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Content */}
            <div className="flex min-h-[620px] flex-col justify-center bg-white px-[40px] py-[45px] max-lg:min-h-0 max-lg:px-8 max-sm:px-5 max-sm:py-8">
              <p className="font-archivo text-[28px] font-bold leading-[1.25] text-[#C62027] max-lg:text-[24px] max-sm:text-[22px]">
                Regulation. Capital. Contracts. Disputes. Right from Land to
                Loans. Join In!
              </p>

              <h2 className="mt-3 font-poppins text-[37px] font-bold leading-[1.1] tracking-[-0.5px] text-[#005C99] max-xl:text-[32px] max-md:text-[28px] max-sm:text-[26px]">
                A definitive gathering for leaders shaping the legal future of
                India&rsquo;s RE, Infra &amp; Construction domain.
              </h2>

              <span className="mt-4 block h-[3px] w-[135px] bg-[#C62027]" />

              <p className="mt-5 font-archivo text-[16px] leading-[1.55] text-[#333] max-sm:text-[16px]">
                As we enter a phase where{" "}
                <strong className="font-bold">
                  regulation, investment and project complexity are intersecting
                  like never before.
                </strong>{" "}
                From evolving{" "}
                <strong className="font-bold">
                  RERA enforcement and insolvency battles
                </strong>{" "}
                to the rise of{" "}
                <strong className="font-bold">
                  institutional capital, new asset classes and digital land
                  governance
                </strong>
                ,{" "}
                <strong className="font-bold text-[#C62027]">
                  the legal playbook for the industry is being rewritten.
                </strong>
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 max-sm:justify-center">
                {EVENT_CONFIG.registrationOpen && (
                  <Link href="/#delegate-plans" className={buttonClass}>
                    <span>Register Now</span>
                  </Link>
                )}
                <Link href="/#gallery" className={buttonClass}>
                  <GalleryIcon className="shrink-0 text-white transition-colors duration-300 group-hover:text-[#C62027]" />
                  <span>Summit Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
