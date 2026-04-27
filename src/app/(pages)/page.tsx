import Image from "next/image";
import Link from "next/link";


import InstagramEmbed from "@/components/InstagramEmbed";
import BookingSection from "@/components/Calendar";
import VideoCarousel from "@/components/InstaCarousel";
import NewsSection from "@/components/NewsSection";


export default function Home() {
    return (
        <main className="flex flex-col w-full min-h-screen">

            <section className="w-full">
                <div className="relative w-full overflow-hidden">
                    <img
                        src="/front.jpg"
                        className="w-full h-auto object-cover"
                        alt="Tall Ship Races"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                    <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
                        <div className="text-white">
                            <h1 className="text-8xl md:text-8xl font-black leading-[0.8] tracking-tighter drop-shadow-2xl">
                                TALL<br />
                                SHIP<br />
                                RACES
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <div className="w-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col gap-32 py-12">

                <section>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">HVA ER TALL SHIP RACES</h1>
                    <div className="flex flex-row gap-8">
                        <p className="text-2xl">Tall ship races er Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, ipsam exercitationem, dolore repellat doloremque ad reiciendis, voluptatum temporibus accusantium beatae officia? Vero molestiae, a illum voluptatem quasi nam illo accusantium!</p>
                        <img src="/img/explain.jpg" alt="Bilde av skip" className="w-2xl" />
                    </div>
                </section>

                <section className="w-full">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">AKTUELT</h1>

                    <div className="flex flex-col gap-12">
                        <div>
                            <NewsSection />
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-row justify-between">
                                <h2 className="text-2xl font-bold">Galleri</h2>
                                <Link href="/gallary">
                                    <button className="text-1xl font-bold cursor-pointer hover:text-[#002657]">Se alle</button>
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <img src="/img/gallary/tallship1.jpg" className="rounded-lg aspect-square object-cover" alt="" />
                                <img src="/img/gallary/tallship2.jpg" className="rounded-lg aspect-square object-covereazeawsz" alt="" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-6 w-full">
                            <VideoCarousel />
                        </div>
                    </div>
                </section>

                <section className="w-full">
                    <BookingSection />
                </section>

            </div>
        </main>
    );
}