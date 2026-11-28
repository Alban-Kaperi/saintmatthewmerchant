import { Link } from '@inertiajs/react';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SiteAnnouncement, SiteContent } from '@/types/site';

type Props = {
    announcement: SiteAnnouncement;
    labels: SiteContent['announcement'];
    readMoreLabel: string;
};

const dismissedStorageKey = 'announcement-dismissed';

/**
 * Floating button that draws attention to the highlighted post. Closing it hides that
 * post only, so the next highlighted post shows up again. Like the WhatsApp button it is
 * sticky inside the page, and shares the bottom edge with it.
 */
export default function AnnouncementButton({
    announcement,
    labels,
    readMoreLabel,
}: Props) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        let wasDismissed = false;

        try {
            wasDismissed =
                window.localStorage.getItem(dismissedStorageKey) ===
                String(announcement.id);
        } catch {
            // Storage can be blocked (private mode); the button then just shows again.
        }

        if (wasDismissed) {
            return;
        }

        const timer = window.setTimeout(() => setIsVisible(true), 800);

        return () => window.clearTimeout(timer);
    }, [announcement.id]);

    const dismiss = () => {
        setIsVisible(false);

        try {
            window.localStorage.setItem(
                dismissedStorageKey,
                String(announcement.id),
            );
        } catch {
            // Ignore: dismissal only lasts for this page view.
        }
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="pointer-events-none sticky bottom-0 z-30 h-0">
            <aside
                aria-label={labels.badge}
                data-announcement
                className="pointer-events-auto absolute bottom-4 left-4 w-[calc(100%-7rem)] max-w-[23rem] animate-in duration-500 fade-in slide-in-from-left-8 sm:bottom-6 sm:left-6"
            >
                <Link
                    href={announcement.url}
                    className="group flex items-center gap-3 border border-bronze bg-paper p-2.5 shadow-[0_18px_45px_-12px_rgb(23_19_15/0.4)] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-bronze-deep focus-visible:outline-none sm:gap-4 sm:p-3"
                >
                    <img
                        src={announcement.thumbnailUrl}
                        alt=""
                        width={96}
                        height={96}
                        className="size-14 shrink-0 bg-sand object-cover sm:size-24"
                    />
                    <span className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-2 bg-bronze-deep px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.18em] text-ivory uppercase">
                            <span className="relative flex size-1.5">
                                <span className="absolute inline-flex size-full rounded-full bg-ivory opacity-75 motion-safe:animate-ping" />
                                <span className="relative inline-flex size-1.5 rounded-full bg-ivory" />
                            </span>
                            {labels.badge}
                        </span>
                        <span className="mt-1 line-clamp-2 font-display text-lg leading-[1.15] font-medium break-words text-ink sm:mt-1.5 sm:text-xl">
                            {announcement.title}
                        </span>
                        {/* Left out on phones to keep the card small. */}
                        <span className="mt-1 hidden items-center gap-1.5 text-sm font-medium text-bronze-deep sm:flex">
                            {readMoreLabel}
                            <ArrowRight
                                className="size-4 transition-transform group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </span>
                    </span>
                </Link>
                <button
                    type="button"
                    onClick={dismiss}
                    aria-label={labels.dismiss}
                    className="absolute -top-3 -right-3 inline-flex size-7 items-center justify-center rounded-full bg-ink text-ivory transition-colors hover:bg-ink/80"
                >
                    <X className="size-3.5" aria-hidden="true" />
                </button>
            </aside>
        </div>
    );
}
