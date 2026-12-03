import Link from "next/link";
import AWCard from "@/components/ui/AWCard";

type CompetitionCardApiProps = {
  locale: string;
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  category: string;
  participationType: string;
  access: string;
  location: string;
  status: string;
  isFree: boolean;
  entryFee?: string | number | null;
  currency: string;
  featured: boolean;
  viewLabel: string;
  index?: number;
};

type CompetitionCardLegacyProps = {
  item: unknown;
};

type CompetitionCardProps =
  | CompetitionCardApiProps
  | CompetitionCardLegacyProps;

export default function CompetitionCard(
  props: CompetitionCardProps
) {
  /*
   * Backward compatibility for legacy backup/demo pages.
   * These files are not part of the active ARCH.WORLD listing.
   */
  if ("item" in props) {
    return null;
  }

  const {
    locale,
    id,
    slug,
    title,
    description,
    category,
    participationType,
    access,
    location,
    status,
    isFree,
    entryFee,
    currency,
    featured,
    viewLabel,
    index = 0,
  } = props;

  const fee =
    isFree
      ? null
      : entryFee !== null &&
          entryFee !== undefined &&
          entryFee !== ""
        ? `${entryFee} ${currency}`
        : null;

  const isRTL =
    locale === "fa" ||
    locale === "ar";

  return (
    <AWCard
      className={`card card-hover arch-card-stagger${
        featured ? " arch-card-featured" : ""
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Link
        href={`/${locale}/competitions/${slug}`}
        aria-label={title}
        style={{
          display: "block",
          height: "100%",
          color: "inherit",
          textDecoration: "none",
          padding: 28,
          animationDelay: `${index * 120}ms`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 15,
            flexWrap: "wrap",
          }}
        >
          <span className="badge">
            {category}
          </span>

          <span className="badge badge-success">
            {status}
          </span>
        </div>

        <h2
          style={{
            margin: "28px 0 10px",
            fontSize: "clamp(25px,4vw,38px)",
            letterSpacing: "-0.045em",
          }}
        >
          {title}
        </h2>

        {description && (
          <p
            className="muted"
            style={{
              fontSize: 14,
              lineHeight: 1.8,
            }}
          >
            {description}
          </p>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 22,
          }}
        >
          <span className="badge">
            {participationType}
          </span>

          <span className="badge">
            {access}
          </span>

          <span className="badge">
            {fee ?? (isFree ? "Free" : "—")}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            marginTop: 28,
            paddingTop: 16,
            borderTop: "1px solid var(--line-soft)",
            fontSize: 12,
          }}
        >
          <span>
            {location}
          </span>

          <span>
            {viewLabel} →
          </span>
        </div>

        <span
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            border: 0,
          }}
        >
          {id}
        </span>
      </Link>
    </AWCard>
  );
}