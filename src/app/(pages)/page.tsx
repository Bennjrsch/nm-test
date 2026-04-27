import Image from "next/image";
import InstagramEmbed from "@/components/InstagramEmbed";
import Calendar from 'react-calendar';

export default function Home() {
    return (
        <div className="flex max-w-6xl items-center">
            <main className="flex min-h-screen flex-col gap-8">
                <h1>
                    Hei
                </h1>
                <section className="w-full h-full">
                    <h1>Aktuelt</h1>
                    <div className="w-full h-full">
                        <div className="flex flex-col gap-4">
                            <h2>Galleri</h2>
                            <div className="flex flex-row gap-4 w-full h-full">
                                <img src="https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.amm3ZIOTM2TuVcP-wu96gwHaHa%3Fpid%3DApi&sp=1777294018T35a0111ed2ccb3fb5fedbcd426579103c2c1976877dea82a8b5fa4b8d3a4be57" alt="" />
                                <img src="https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.amm3ZIOTM2TuVcP-wu96gwHaHa%3Fpid%3DApi&sp=1777294018T35a0111ed2ccb3fb5fedbcd426579103c2c1976877dea82a8b5fa4b8d3a4be57" alt="" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h2>Se de nyeste videoene!</h2>
                            <div className="flex flex-row gap-4">
                                <InstagramEmbed url="https://www.instagram.com/reel/DKiwyFuI57a/embed" />
                                <InstagramEmbed url="https://www.instagram.com/reel/DKiwyFuI57a/embed" />
                                <InstagramEmbed url="https://www.instagram.com/reel/DKiwyFuI57a/embed" />
                                <InstagramEmbed url="https://www.instagram.com/reel/DKiwyFuI57a/embed" />
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <h1>Meld deg på et arrangemang!</h1>
                    <div>
                        <h2>Se hvor du kan delta</h2>
                        <div className="flex flex-row gap-8 w-full h-full">
                            <Calendar />
                            <div className=" p-4 border rounded h-full w-full">
                                <p>content</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <h1></h1>
                </section>
            </main>
        </div>
    );
}