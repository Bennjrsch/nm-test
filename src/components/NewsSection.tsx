import Link from "next/link";

const newsData = [
    {
        id: 1,
        title: "Statsraad Lehmkuhl ankommer Kristiansand",
        category: "Event",
        date: "24. April 2026",
        image: "/img/news/Statsraad-Lehmkuhl.jpg", // Replace with your image paths
        excerpt: "Det majestetiske skipet ventes å legge til kai tidlig torsdag morgen. Det blir åpent skip og omvisning for publikum.",
    },
    {
        id: 2,
        title: "Slik blir frivillig-programmet for 2026",
        category: "Frivillig",
        date: "20. April 2026",
        image: "/img/news/route.jpg",
        excerpt: "Vi trenger over 400 frivillige til årets største folkefest. Påmeldingen har nå åpnet for alle interesserte.",
    },
    {
        id: 3,
        title: "Nye ruter for paraden er bekreftet",
        category: "Seilas",
        date: "15. April 2026",
        image: "/img/news/parade.jpg",
        excerpt: "Parade of Sail vil i år følge en ny rute som gir publikum enda bedre sikt fra Odderøya og bystranda.",
    }
];

export default function NewsSection() {
    return (
        <section className="w-full">
            <div className="flex flex-row justify-between items-end mb-8">
                <h2 className="text-2xl font-bold">Nyheter</h2>
                <Link href="/nyheter">
                    <button className="text-xl font-bold cursor-pointer hover:text-blue-700 transition-colors border-b-2 border-black hover:border-blue-700 pb-1">
                        Se alle nyheter
                    </button>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {newsData.map((item) => (
                    <Link href={`/nyheter/${item.id}`} key={item.id} className="group flex flex-col gap-4">
                        {/* Image Container */}
                        <div className="relative overflow-hidden rounded-2xl aspect-[16/10]">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full shadow-sm">
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-900">
                                    {item.category}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col gap-2">
                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-tighter">
                                {item.date}
                            </p>
                            <h3 className="text-2xl font-black leading-tight group-hover:text-blue-800 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 line-clamp-2">
                                {item.excerpt}
                            </p>
                            <div className="flex items-center gap-2 mt-2 text-blue-900 font-bold group-hover:gap-4 transition-all">
                                Les mer <span>→</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}