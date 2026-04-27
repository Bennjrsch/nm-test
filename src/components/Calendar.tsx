"use client";
import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Import base styles first

export default function BookingSection() {
    const [date, setDate] = useState(new Date());

    return (
        <section className="w-full py-12">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">
                Meld deg på!
            </h1>

            <div className="flex flex-col lg:flex-row gap-12 items-start">
                {/* CALENDAR SIDE */}
                <div className="flex-1 w-full group">
                    <div className="custom-calendar overflow-hidden border border-gray-100 p-4 bg-white">
                        <Calendar
                            onChange={setDate}
                            value={date}
                            locale="nb-NO" // Set to Norwegian
                        />
                    </div>
                </div>

                {/* INFO SIDE */}
                <div className="flex-1 w-full">
                    <div className="p-8 rounded-3xl bg-slate-900 text-white h-full shadow-xl">
                        <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-8 bg-blue-500 rounded-full inline-block"></span>
                            Informasjon
                        </h2>

                        <div className="space-y-6">
                            <div>
                                <p className="text-slate-400 uppercase text-sm tracking-widest font-bold">Valgt Dato</p>
                                <p className="text-2xl font-medium text-blue-400">
                                    {date.toLocaleDateString('no-NO', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </p>
                            </div>

                            <p className="text-slate-300 leading-relaxed text-lg">
                                Her kan du se oversikt over alle kommende seilaser og events.
                                Velg en dato i kalenderen for å se tilgjengelige plasser.
                            </p>

                            <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 transition-colors rounded-xl font-bold text-lg">
                                Gå til påmelding
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}