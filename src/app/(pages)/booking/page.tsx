import BookingSection from "@/components/Calendar"

export default function Booking() {
    return (
        <main>
            <div className="w-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col gap-16 py-12">
                <BookingSection></BookingSection>
            </div>
        </main>
    )
}