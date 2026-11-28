import { Link } from '@inertiajs/react';
import type { SiteContent } from '@/types/site';

type Props = {
    labels: SiteContent['cookie_consent'];
    privacyUrl: string;
    onAccept: () => void;
};

/**
 * A fixed notice about the necessary cookies and browser storage this site uses, shown
 * until the visitor acknowledges it. Kept as its own fixed bar rather than the sticky
 * trick used for the WhatsApp button, since it spans the full width of the screen.
 */
export default function CookieConsent({ labels, privacyUrl, onAccept }: Props) {
    return (
        <div
            role="region"
            aria-label={labels.message}
            className="fixed inset-x-0 bottom-0 z-40 animate-in border-t border-hairline bg-paper shadow-[0_-8px_30px_rgb(23_19_15/0.12)] duration-300 slide-in-from-bottom-4"
        >
            <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
                <p className="text-sm leading-relaxed text-stone">
                    {labels.message}{' '}
                    <Link
                        href={privacyUrl}
                        className="font-medium text-ink underline underline-offset-4 hover:text-bronze-deep"
                    >
                        {labels.privacy_link}
                    </Link>
                </p>
                <button
                    type="button"
                    onClick={onAccept}
                    className="w-full shrink-0 bg-ink px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-ink/85 sm:w-auto"
                >
                    {labels.accept}
                </button>
            </div>
        </div>
    );
}
