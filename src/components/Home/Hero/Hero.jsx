"use client";
import MaxWidthWrapper from "@/components/custom/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { customLoader } from "@/utils/customLoader";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

const slides = [
  {
    id: 1,
    description:
      "Discover durable, ergonomic hospital furniture crafted for patient comfort and efficiency. Our range includes beds, chairs, tables, and storage solutions designed to support seamless healthcare environments.",
    images: {
      lg: "/heroBanner1_lg.png",
      md: "/heroBanner1_md.png",
      sm: "/heroBanner1_sm.jpg",
    },
    navigateTo: "/hospital-furniture",
  },
  {
    id: 2,
    description:
      "Explore high-quality medical equipment designed to enhance patient care and streamline healthcare workflows. Our range includes diagnostic devices, surgical tools, and monitoring systems built for reliability and precision.",
    images: {
      lg: "/heroBanner1_lg.png",
      md: "/heroBanner1_md.png",
      sm: "/heroBanner1_sm.jpg",
    },
    navigateTo: "/medical-equipment",
  },
];

export function Hero() {
  return (
    <Carousel
      className="mt-16 w-full md:min-h-[80vh]"
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 4500,
        }),
      ]}
    >
      <CarouselContent>
        {slides?.map((slide) => (
          <CarouselItem key={slide.id} className="w-full">
            <div className="relative ">
              <picture>
                <source
                  media="(min-width:1080px)"
                  className="w-full"
                  srcset={slide?.images.lg}
                />
                <source
                  media="(min-width:768px)"
                  className="h-[90vh] w-full"
                  srcset={slide?.images.md}
                />
                <Image
                  src={slide?.images?.sm}
                  height={500}
                  width={1000}
                  alt={slide?.description}
                  className="w-full h-[80vh] object-cover"
                  loader={customLoader}
                />
              </picture>

              <div className="absolute w-full h-[40%] xl:h-[20%] bg-gradient-to-t bottom-0 left-0 from-[#0767BD] to-[#0768bd00]"></div>

              <MaxWidthWrapper className="absolute bottom-5 flex flex-col lg:flex-row lg:justify-between gap-5">
                <p className="text-white text-sm md:text-base font-semibold max-w-4xl line-clamp-2 ">{slide?.description}</p>
                <Link
                  className="flex  items-center  rounded-full border-r-0 border  h-max w-max "
                  href={slide?.navigateTo}
                >
                  {" "}
                  <button className="flex items-center pl-6 gap-2 text-sm md:text-base text-nowrap  text-white">
                    Explore More{" "}
                    <FaArrowRight className="rounded-full bg-white p-1 text-3xl md:text-4xl text-[#181A39] -rotate-45" />
                  </button>
                </Link>
              </MaxWidthWrapper>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
