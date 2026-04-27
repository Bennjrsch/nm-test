"use client";

interface InstagramEmbedProps {
    url: string;
}

export default function InstagramEmbed({ url }: InstagramEmbedProps) {
    return (
        <div className="w-full flex justify-center py-4">
            <iframe width="320" height="600" src={url} frameborder="0"></iframe>
        </div>
    );
}