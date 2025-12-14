"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

export function ScrollHero() {
    return (
        <section>
            <ScrollExpandMedia
                mediaType="image"
                mediaSrc="https://images.unsplash.com/photo-1682687982501-1e58ab814714?q=80&w=1280&auto=format&fit=crop"
                bgImageSrc="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920&auto=format&fit=crop"
                title="Immersive Showcase"
                date="Explore Deeper"
                scrollToExpand="Scroll to Expand"
                textBlend={true}
            >
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h3 className="text-3xl font-bold font-heading text-foreground">Welcome to the Deep Dive</h3>
                    <p className="text-lg text-muted-foreground">
                        Not everything reveals itself at once.
                    </p>
                </div>
            </ScrollExpandMedia>
        </section>
    );
}
