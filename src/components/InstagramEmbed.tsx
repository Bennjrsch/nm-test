"use client";

interface InstagramEmbedProps {
    url: string;
}

export default function InstagramEmbed({ url }: InstagramEmbedProps) {
    return (
        <div className="w-full flex justify-center py-4">
            <iframe width="320" height="600" src={url} frameBorder="0"></iframe>
        </div>
    );
}