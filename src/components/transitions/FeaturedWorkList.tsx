import Link from "next/link";

export interface FeaturedWorkItem {
  id: string;
  prefix: string;
  suffix?: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  external?: boolean;
}

interface FeaturedWorkListProps {
  items: FeaturedWorkItem[];
  eyebrow?: string;
  title?: string;
  hint?: string;
  className?: string;
}

export function FeaturedWorkList({
  items,
  eyebrow,
  title,
  hint,
  className = "",
}: FeaturedWorkListProps) {
  return (
    <div className={className}>
      {eyebrow || title || hint ? (
        <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-4">
          <div>
            {eyebrow ? (
              <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="font-bricolage text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                {title}
              </h2>
            ) : null}
          </div>
          {hint ? (
            <p className="max-w-[34ch] text-sm leading-relaxed text-[#4f5258]">{hint}</p>
          ) : null}
        </div>
      ) : null}

      <ul className="group/list border-b-[1.5px] border-[#111315]">
        {items.map((item, i) => {
          const isExternal = Boolean(item.external);
          const linkClass =
            "flex w-full items-center justify-between pl-7 font-bricolage text-[clamp(1.65rem,6.4vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#111315] md:justify-center md:pl-0";

          const content = (
            <>
              <span>{item.prefix}</span>
              <span
                aria-hidden="true"
                data-fw-visual
                className="relative mx-2 inline-block h-[1.3em] w-[2.1em] shrink-0 overflow-hidden rounded-[6px] bg-[#EAE6DC] md:mx-[0.14em] md:h-[0.92em] md:w-0 md:transition-[width,margin] md:duration-[220ms] md:ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover/item:mx-[0.22em] md:group-hover/item:w-[1.56em] md:group-hover/item:duration-[450ms] md:group-focus-within/item:mx-[0.22em] md:group-focus-within/item:w-[1.56em] md:group-focus-within/item:duration-[450ms] motion-reduce:transition-none"
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? ""}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover md:scale-[1.18] md:transition-transform md:duration-[450ms] md:ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover/item:scale-100 md:group-focus-within/item:scale-100 motion-reduce:transition-none"
                />
              </span>
              {item.suffix ? <span>{item.suffix}</span> : null}
            </>
          );

          return (
            <li
              key={item.id}
              data-fw-item
              className="group/item relative flex items-center justify-center border-t-[1.5px] border-[#111315] py-3.5 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] md:py-5 md:group-hover/list:opacity-30 md:hover:!opacity-100 md:focus-within:!opacity-100 motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0.5 top-3.5 font-mono text-xs text-[#D94E1F]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {isExternal ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {content}
                </a>
              ) : (
                <Link href={item.href} className={linkClass}>
                  {content}
                </Link>
              )}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-3 hidden -translate-x-1.5 translate-y-1.5 font-mono text-lg text-[#D94E1F] opacity-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] md:block md:group-hover/item:translate-x-0 md:group-hover/item:translate-y-0 md:group-hover/item:opacity-100 md:group-focus-within/item:translate-x-0 md:group-focus-within/item:translate-y-0 md:group-focus-within/item:opacity-100"
              >
                ↗
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
