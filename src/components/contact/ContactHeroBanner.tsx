"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import CONTACT_BANNER_IMAGE from "../../../public/images/contact/contact_banner.png";


export function ContactHeroBanner() {
  return (
    <section className="relative flex min-h-[480px] w-full items-center overflow-hidden border-b border-[#E8ECE9] bg-[#FAFBF9] lg:min-h-[540px]">
      <div className="absolute inset-0 h-full w-full">
        <Image
          src={CONTACT_BANNER_IMAGE}
          alt="Contact StudyWise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] sm:object-[72%_center] lg:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFBF9]/95 via-[#FAFBF9]/90 to-[#FAFBF9]/40 sm:bg-gradient-to-r sm:from-[#FAFBF9] sm:via-[#FAFBF9]/85 sm:via-45% sm:to-transparent lg:via-[#FAFBF9]/75 lg:w-[65%]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-full w-full items-center py-14 sm:py-18 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex w-full max-w-xl flex-col justify-center lg:max-w-2xl"
          >
            <span className="text-[12px] font-bold tracking-[0.25em] text-[#36887F] uppercase sm:text-xs">
              CONTACT STUDYWISE
            </span>

            <h1
              style={{ lineHeight: 1.18 }}
              className="mt-3.5 font-serif text-4xl font-extrabold !leading-[1.18] tracking-tight text-[#0F1E17] sm:text-5xl lg:text-[50px] xl:text-[56px]"
            >
              Let’s talk.
            </h1>

            <p
              style={{ lineHeight: 1.6 }}
              className="mt-4 max-w-xl text-[16px] lg:text-[20px] sm:text-[16px] !leading-[1.6] text-[#333030]"
            >
              Have a question about StudyWise, mentoring, partnerships or your study-abroad journey? We’d love to hear from you.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}