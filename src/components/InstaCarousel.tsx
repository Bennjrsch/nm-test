"use client";

import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import InstagramEmbed from "./InstagramEmbed";

const urls = [
    "https://www.instagram.com/reel/DKiwyFuI57a/embed",
    "https://www.instagram.com/reel/DKiwyFuI57a/embed",
    "https://www.instagram.com/reel/DKiwyFuI57a/embed",
    "https://www.instagram.com/reel/DKiwyFuI57a/embed",
    "https://www.instagram.com/reel/DKiwyFuI57a/embed",
];

export default function VideoCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const onDotButtonClick = useCallback((index: number) => {
        if (!emblaApi) return;
        emblaApi.scrollTo(index);
    }, [emblaApi]);

    const onSelect = useCallback((emblaApi: any) => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;

        setScrollSnaps(emblaApi.scrollSnapList());
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
    }, [emblaApi, onSelect]);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    return (
        <section className="w-full py-10">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-black tracking-tighter">Sjekk ut de nyeste videoene!</h2>
                <div className="flex gap-2">
                    <button onClick={scrollPrev} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full cursor-pointer"><img src="/icon/chevron-left.svg" alt="Skroll tilbake" className="w-8 h-auto" /></button>
                    <button onClick={scrollNext} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full cursor-pointer"><img src="/icon/chevron-right.svg" alt="Skroll frem" className="w-8 h-auto" /></button>
                </div>
            </div>

            {/* Carousel Viewport */}
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex -ml-4">
                    {urls.map((url, index) => (
                        <div key={index} className="min-w-0 pl-4 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%]">
                            <div className="rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                                <InstagramEmbed url={url} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
                {scrollSnaps.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => onDotButtonClick(index)}
                        className={`h-3 w-3 rounded-full transition-all duration-300 ${index === selectedIndex
                            ? "bg-blue-600 w-8" // Active dot is wider and blue
                            : "bg-gray-300 hover:bg-gray-400"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}