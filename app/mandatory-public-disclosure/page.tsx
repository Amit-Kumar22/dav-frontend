"use client";

import Link from "next/link";
import { ArrowLeft, Download, Eye, FileText, ShieldCheck } from "lucide-react";
import SiteFooter from "@/components/site/sections/SiteFooter";
import SiteHeader from "@/components/site/sections/SiteHeader";
import SiteSkeleton from "@/components/site/sections/SiteSkeleton";
import TopBar from "@/components/site/sections/TopBar";
import { useSiteContent } from "@/components/site/useSiteContent";
import {
  fileUrl,
  useDisclosure,
  type DisclosureDocument,
  type DisclosureRow,
} from "@/lib/disclosure";

const SECTIONS = [
  { id: "general", letter: "A", title: "General Information" },
  { id: "documents", letter: "B", title: "Documents and Information" },
  { id: "academics", letter: "C", title: "Result and Academics" },
  { id: "staff", letter: "D", title: "Staff (Teaching)" },
  { id: "infrastructure", letter: "E", title: "School Infrastructure" },
] as const;

function SectionTitle({ id }: { id: (typeof SECTIONS)[number]["id"] }) {
  const section = SECTIONS.find((item) => item.id === id)!;
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-premium-sm">
        {section.letter}
      </span>
      <h2 className="text-xl font-bold text-heading sm:text-2xl">
        {section.title}
      </h2>
    </div>
  );
}

function InfoTable({ rows }: { rows: DisclosureRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-premium-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-primary/5 text-xs uppercase tracking-wide text-ink/60">
          <tr>
            <th className="hidden w-14 px-4 py-3 font-semibold sm:table-cell">
              S.No.
            </th>
            <th className="px-4 py-3 font-semibold">Information</th>
            <th className="px-4 py-3 font-semibold">Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/5">
          {rows.map((row, index) => (
            <tr
              key={row.label}
              className="align-top transition-colors hover:bg-primary/[0.03]"
            >
              <td className="hidden px-4 py-3 text-ink/50 sm:table-cell">
                {index + 1}
              </td>
              <td className="px-4 py-3 font-medium text-ink/80">{row.label}</td>
              <td className="px-4 py-3 font-semibold text-heading [overflow-wrap:anywhere]">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocumentList({ documents }: { documents: DisclosureDocument[] }) {
  return (
    <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {documents.map((doc, index) => {
        const url = fileUrl(doc.file);
        return (
          <li
            key={doc.file}
            className="flex min-w-0 items-center gap-3 rounded-2xl border sm:gap-4 border-ink/10 bg-white p-4 shadow-premium-sm transition-all hover:-translate-y-0.5 hover:shadow-premium"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <FileText size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-ink/45">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="text-sm font-semibold leading-snug text-heading">
                {doc.title}
              </p>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${doc.title}`}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                <Eye size={14} /> View
              </a>
              <a
                href={url}
                download
                aria-label={`Download ${doc.title}`}
                className="inline-flex items-center rounded-lg border border-ink/15 px-2.5 py-2 text-ink/70 transition-colors hover:bg-ink/5"
              >
                <Download size={14} />
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function MandatoryPublicDisclosurePage() {
  const site = useSiteContent();
  const disclosure = useDisclosure();

  if (site.loading || disclosure === undefined) return <SiteSkeleton />;

  const heroImage = disclosure?.heroImage
    ? fileUrl(disclosure.heroImage)
    : site.heroSlides.find((slide) => slide.backgroundImageUrl?.trim())
        ?.backgroundImageUrl;

  // Header/footer links point at home-page anchors; from here they must go back to the home page.
  const navItems = site.navItems.map((item) =>
    item.url?.startsWith("#") ? { ...item, url: `/${item.url}` } : item,
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <TopBar
        contact={site.content.contact}
        socials={site.socials}
        tone="dark"
      />
      <SiteHeader
        header={site.content.header}
        navItems={navItems}
        schoolName={site.schoolName}
        tagline={site.tagline}
        brochure={site.brochure}
      />

      <main className="flex-1">
        <section className="relative isolate overflow-hidden bg-primary text-white">
          {heroImage && (
            // eslint-disable-next-line @next/next/no-img-element -- CMS image from the school's own uploads
            <img
              src={heroImage}
              alt=""
              aria-hidden
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
          )}
          {/* Darkens the photo so the white heading stays readable, with a hint of the school colour. */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-primary/45" />
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium opacity-80 hover:opacity-100"
            >
              <ArrowLeft size={15} /> Home
            </Link>
            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-80">
              <ShieldCheck size={16} /> As per CBSE Appendix-IX
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Mandatory Public Disclosure
            </h1>
            <p className="mt-3 max-w-2xl opacity-85">
              {site.schoolName}
              {disclosure?.updatedOn
                ? ` · Last updated ${disclosure.updatedOn}`
                : ""}
            </p>
            {disclosure && (
              <div className="mt-7 flex flex-wrap gap-2">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold backdrop-blur transition-colors hover:bg-white/25"
                  >
                    {section.letter}. {section.title}
                  </a>
                ))}
                {disclosure.form && (
                  <a
                    href={fileUrl(disclosure.form.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary transition-transform hover:-translate-y-0.5"
                  >
                    <Download size={14} /> {disclosure.form.title}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {!disclosure ? (
          <p className="mx-auto max-w-6xl px-4 py-20 text-center text-ink/60 sm:px-6">
            The mandatory public disclosure has not been published yet.
          </p>
        ) : (
          <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
            <section id="general" className="scroll-mt-28">
              <SectionTitle id="general" />
              <InfoTable rows={disclosure.general} />
            </section>

            <section id="documents" className="scroll-mt-28">
              <SectionTitle id="documents" />
              <DocumentList documents={disclosure.documents} />
              {disclosure.documentsNote && (
                <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                  <strong>Note:</strong> {disclosure.documentsNote}
                </p>
              )}
            </section>

            <section id="academics" className="scroll-mt-28">
              <SectionTitle id="academics" />
              <DocumentList documents={disclosure.academics} />
              {disclosure.results.length > 0 && (
                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  {disclosure.results.map((result) => (
                    <div
                      key={result.className}
                      className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-premium-sm"
                    >
                      <h3 className="border-b border-ink/10 px-5 py-4 font-bold text-heading">
                        Board Result · {result.className}
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-primary/5 text-xs uppercase tracking-wide text-ink/60">
                            <tr>
                              <th className="px-4 py-3 text-left font-semibold">
                                Year
                              </th>
                              <th className="px-4 py-3 text-right font-semibold">
                                Registered
                              </th>
                              <th className="px-4 py-3 text-right font-semibold">
                                Passed
                              </th>
                              <th className="px-4 py-3 text-left font-semibold">
                                Pass %
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-ink/5">
                            {result.rows.map((row) => (
                              <tr key={row.year}>
                                <td className="px-4 py-3 font-semibold text-heading">
                                  {row.year}
                                </td>
                                <td className="px-4 py-3 text-right text-ink/75">
                                  {row.registered}
                                </td>
                                <td className="px-4 py-3 text-right text-ink/75">
                                  {row.passed}
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-2">
                                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-ink/10 sm:w-24">
                                      <div
                                        className="h-full rounded-full bg-primary"
                                        style={{
                                          width: `${Math.min(100, row.percentage)}%`,
                                        }}
                                      />
                                    </div>
                                    <span className="font-semibold text-heading">
                                      {row.percentage.toFixed(2)}%
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section id="staff" className="scroll-mt-28">
              <SectionTitle id="staff" />
              <InfoTable rows={disclosure.staff} />
            </section>

            <section id="infrastructure" className="scroll-mt-28">
              <SectionTitle id="infrastructure" />
              <InfoTable rows={disclosure.infrastructure} />
            </section>
          </div>
        )}
      </main>

      <SiteFooter
        setting={site.content.setting}
        contact={site.content.contact}
        navItems={navItems}
        socials={site.socials}
        schoolName={site.schoolName}
        tagline={site.tagline}
        logoUrl={site.content.header?.logoUrl ?? ""}
        aboutText={site.aboutText}
        brochure={site.brochure}
      />
    </div>
  );
}
