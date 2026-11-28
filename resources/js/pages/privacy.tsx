import { Head } from '@inertiajs/react';
import Eyebrow from '@/components/site/eyebrow';
import SiteLayout, { siteContainer } from '@/components/site/site-layout';
import type { Site } from '@/types/site';

type Props = {
    site: Site;
};

export default function Privacy({ site }: Props) {
    const { content, contact } = site;
    const { privacy } = content;

    return (
        <>
            <Head title={privacy.meta_title} />

            <SiteLayout site={site}>
                <section
                    aria-labelledby="privacy-title"
                    className="border-b border-hairline bg-sand py-16 sm:py-20 lg:py-24"
                >
                    <div className={`${siteContainer} flex flex-col gap-6`}>
                        <Eyebrow>{privacy.eyebrow}</Eyebrow>
                        <h1
                            id="privacy-title"
                            className="font-display text-[2.6rem] leading-[1.08] font-normal tracking-[-0.01em] sm:text-5xl lg:text-[3.6rem]"
                        >
                            {privacy.title}
                        </h1>
                        <p className="text-sm font-medium tracking-[0.1em] text-bronze-deep uppercase">
                            {privacy.updated}
                        </p>
                    </div>
                </section>

                <section className="py-16 sm:py-20 lg:py-24">
                    <div
                        className={`${siteContainer} flex max-w-[44rem] flex-col gap-12`}
                    >
                        <p className="text-[1.075rem] leading-[1.75] text-stone">
                            {privacy.intro}
                        </p>

                        {privacy.sections.map((section) => (
                            <div
                                key={section.title}
                                className="flex flex-col gap-4 border-t border-hairline pt-8"
                            >
                                <h2 className="font-display text-2xl leading-tight">
                                    {section.title}
                                </h2>
                                {section.paragraphs.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="leading-relaxed text-stone"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        ))}

                        {/* The "Contact us" and "Your rights" text points here. */}
                        <ul className="-mt-8 flex flex-col gap-2 font-medium text-ink">
                            {contact.email && (
                                <li>
                                    <a
                                        href={`mailto:${contact.email}`}
                                        className="break-all underline underline-offset-4 hover:text-bronze-deep"
                                    >
                                        {contact.email}
                                    </a>
                                </li>
                            )}
                            {contact.phoneUrl && (
                                <li>
                                    <a
                                        href={contact.phoneUrl}
                                        className="underline underline-offset-4 hover:text-bronze-deep"
                                    >
                                        {contact.phone}
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </section>
            </SiteLayout>
        </>
    );
}
