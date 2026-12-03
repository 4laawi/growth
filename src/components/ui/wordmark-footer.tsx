"use client"

import * as React from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ROGROWTH_CONTACT, scrollToVisibleElement } from "../../data/studioData"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// at least 44 px tall wherever a finger taps it
const tap = "max-md:inline-flex max-md:min-h-11 max-md:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
const serif = "var(--font-display, var(--font-serif, ui-serif, Georgia, serif))"

export type FooterLink = {
  label: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  external?: boolean
}

export type FooterColumn = {
  title: string
  links: FooterLink[]
}

export interface WordmarkFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** The product name: the wordmark top left */
  name: string
  /** The large watermark at the bottom. Defaults to name. */
  wordmark?: string
  /** The name in the © line. */
  legalName?: string
  year: number
  description?: string
  address?: string
  email?: string
  phone?: string
  phoneHref?: string
  whatsappHref?: string
  /** A short status line next to a green dot, such as "All systems normal". */
  status?: string
  /** What screen readers call the footer navigation. */
  navLabel?: string
  columns: FooterColumn[]
  /** A small link at the end of the bottom line. */
  credit?: { label: string; href?: string; onClick?: (e: React.MouseEvent) => void }
}

/**
 * A footer with a short description, link columns that fold on phones, and the product name set large,
 * fading into the background.
 */
export function WordmarkFooter({
  name,
  wordmark,
  legalName,
  year,
  description,
  address,
  email,
  phone,
  phoneHref,
  whatsappHref,
  status,
  navLabel = "Footer",
  columns,
  credit,
  className,
  ...props
}: WordmarkFooterProps) {
  const displayWordmark = wordmark ?? name
  const resolvedPhoneHref = phoneHref || (phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined)

  return (
    <footer className={cn("relative overflow-hidden bg-background text-foreground transition-colors duration-500 ease-out", className)} {...props}>
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 pt-14 pb-10 max-md:gap-8 max-md:px-4 max-md:pt-10 max-md:pb-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5 flex flex-col justify-between">
          <div>
            {/* Top Logo matching exact navbar style: bold sans-serif with tight tracking */}
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center text-[20px] md:text-[22px] font-extrabold tracking-[-0.04em] leading-none text-[#141517] dark:text-white hover:opacity-80 transition-opacity"
            >
              {name}
            </a>
            {description && (
              <p className="mt-1.5 max-w-[300px] text-[13px] md:text-[14px] leading-relaxed text-muted-foreground font-normal">
                {description}
              </p>
            )}

            {/* Quiet, single-instance studio contact metadata */}
            <div className="mt-4 flex flex-col gap-1 text-[13px] text-muted-foreground">
              {address && (
                <address className="flex max-w-[320px] items-start gap-2 not-italic leading-relaxed py-1">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/75" aria-hidden="true" />
                  <span>{address}</span>
                </address>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {phone && resolvedPhoneHref && (
                  <a
                    href={resolvedPhoneHref}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground/85 transition-colors hover:text-[#0D5FF9]",
                      tap
                    )}
                  >
                    <Phone className="size-3.5 shrink-0 text-[#0D5FF9]" aria-hidden="true" />
                    <span className="tabular-nums">{phone}</span>
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground",
                      tap
                    )}
                  >
                    <Mail className="size-3.5 shrink-0 text-muted-foreground/75" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                )}
              </div>
            </div>

            {status && (
              <p className="mt-4 inline-flex items-center gap-2 text-[12px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
                {status}
              </p>
            )}
          </div>
        </div>

        <nav aria-label={navLabel} className="grid grid-cols-2 gap-8 md:col-span-5 md:col-start-8">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground/75 uppercase font-medium">
                {col.title}
              </p>
              <ul className="mt-3 grid gap-1.5 md:mt-4 md:gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href || "#"}
                      onClick={(e) => {
                        if (l.onClick) {
                          e.preventDefault()
                          l.onClick(e)
                        } else if (l.href?.startsWith("#")) {
                          const targetId = l.href.slice(1)
                          if (scrollToVisibleElement(targetId)) {
                            e.preventDefault()
                          }
                        }
                      }}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      className={cn("text-[13.5px] md:text-[14px] text-muted-foreground transition-colors hover:text-foreground cursor-pointer font-normal", tap)}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 md:px-10 pb-5 md:pb-8 text-[12px] md:text-[13px] text-muted-foreground/75">
        <p className="font-mono text-xs tabular-nums tracking-wide">
          © {year} {legalName ?? name}
        </p>
        {credit && (
          <span className="text-xs text-muted-foreground/75">
            {credit.label}
          </span>
        )}
      </div>

      {/* Signature large gradient wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.16em] text-center text-[clamp(3.15rem,18vw,22rem)] leading-[0.9] tracking-[-0.04em] text-transparent select-none [background-clip:text] [-webkit-background-clip:text] [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--color-primary)_32%,transparent),transparent_85%)]"
        style={{ fontFamily: serif, fontWeight: 340 }}
      >
        {displayWordmark}
      </p>
    </footer>
  )
}

/**
 * RoGrowth-branded WordmarkFooter preset complying with RoGrowth design tokens and legal requirements.
 */
export interface RoGrowthWordmarkFooterProps extends Omit<Partial<WordmarkFooterProps>, 'columns'> {
  onOpenLegalModal?: (type: 'terminos' | 'privacidad') => void
  onNavigate?: (path: string) => void
  columns?: FooterColumn[]
}

export function RoGrowthWordmarkFooter({
  name = "rogrowth.ro",
  wordmark = "RoGrowth",
  legalName = "rogrowth.ro",
  year = 2026,
  description = "Studio de design și dezvoltare web.",
  address = ROGROWTH_CONTACT.addressFull,
  email = ROGROWTH_CONTACT.email,
  phone = ROGROWTH_CONTACT.phoneDisplay,
  phoneHref = ROGROWTH_CONTACT.phoneHref,
  whatsappHref,
  status, // Removed to avoid AI dashboard slop
  credit = { label: "București, România", href: "#" },
  onOpenLegalModal,
  onNavigate,
  columns: customColumns,
  className,
  ...props
}: RoGrowthWordmarkFooterProps) {
  const defaultColumns: FooterColumn[] = [
    {
      title: "Navigare",
      links: [
        {
          label: "Creare Site Web",
          href: "/creare-siteweb",
          onClick: onNavigate ? () => onNavigate("/creare-siteweb") : undefined,
        },
        {
          label: "Prețuri & Pachete",
          href: "#pachete-preturi",
          onClick: () => {
            if (!scrollToVisibleElement("pachete-preturi")) {
              scrollToVisibleElement("grila-preturi-site")
            }
          },
        },
        {
          label: "Portofoliu",
          href: "#portfolio",
          onClick: () => {
            if (!scrollToVisibleElement("portfolio")) {
              scrollToVisibleElement("referinte-portofoliu")
            }
          },
        },
        {
          label: "Sistem UI",
          href: "/design-system",
          onClick: onNavigate ? () => onNavigate("/design-system") : undefined,
        },
      ],
    },
    {
      title: "Legal",
      links: [
        {
          label: "Termeni Comerciali",
          href: "#termeni",
          onClick: onOpenLegalModal ? () => onOpenLegalModal("terminos") : undefined,
        },
        {
          label: "Confidențialitate",
          href: "#confidentialitate",
          onClick: onOpenLegalModal ? () => onOpenLegalModal("privacidad") : undefined,
        },
        {
          label: "ANPC",
          href: "https://anpc.ro",
          external: true,
        },
        {
          label: "Litigii Online (SOL)",
          href: "https://ec.europa.eu/consumers/odr",
          external: true,
        },
      ],
    },
  ]

  return (
    <WordmarkFooter
      name={name}
      wordmark={wordmark}
      legalName={legalName}
      year={year}
      description={description}
      address={address}
      email={email}
      phone={phone}
      phoneHref={phoneHref}
      whatsappHref={whatsappHref}
      status={status}
      credit={credit}
      columns={customColumns || defaultColumns}
      className={cn("border-t border-border/40", className)}
      {...props}
    />
  )
}

export default WordmarkFooter
