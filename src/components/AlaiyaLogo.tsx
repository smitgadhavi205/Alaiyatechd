import { cn } from "@/lib/utils";

interface AlaiyaLogoProps {
  className?: string;
  showTechnologies?: boolean;
  logoClassName?: string;
  animateOnHover?: boolean;
}

/**
 * Custom geometric ALAIYA wordmark SVG matching the brand's arch-A, rounded-L,
 * and sharp geometric I-Y-A letterforms. Uses `currentColor` for light/dark adaptability.
 */
export function AlaiyaLogo({
  className,
  showTechnologies = false,
  logoClassName,
  animateOnHover = false,
}: AlaiyaLogoProps) {
  return (
    <span className={cn(animateOnHover && "alaiya-logo-hover", "inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 264 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="ALAIYA"
        className={cn("h-5 w-auto sm:h-6", logoClassName)}
      >
        {/* A (arch without crossbar) */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "0ms" }}
          d="M4 36L15.5 8.5C17.2 4.5 22.8 4.5 24.5 8.5L36 36H29.2L20 13.5L10.8 36H4Z"
          fill="currentColor"
        />
        {/* L (rounded bottom-left corner) */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "65ms" }}
          d="M46 5H52.5V27.5C52.5 29.1569 53.8431 30.5 55.5 30.5H76V36H55C50.0294 36 46 31.9706 46 27V5Z"
          fill="currentColor"
        />
        {/* A (arch without crossbar) */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "130ms" }}
          d="M84 36L95.5 8.5C97.2 4.5 102.8 4.5 104.5 8.5L116 36H109.2L100 13.5L90.8 36H84Z"
          fill="currentColor"
        />
        {/* I */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "195ms" }}
          d="M128 5H134.5V36H128V5Z"
          fill="currentColor"
        />
        {/* Y */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "260ms" }}
          d="M145 5H152.5L163 20.5L173.5 5H181L166.2 26.2V36H159.8V26.2L145 5Z"
          fill="currentColor"
        />
        {/* A (arch without crossbar) */}
        <path
          className="alaiya-letter"
          style={{ animationDelay: "325ms" }}
          d="M188 36L199.5 8.5C201.2 4.5 206.8 4.5 208.5 8.5L220 36H213.2L204 13.5L194.8 36H188Z"
          fill="currentColor"
        />
      </svg>
      {showTechnologies && (
        <svg
          viewBox="0 0 360 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="TECHNOLOGIES"
          className={cn("h-3 w-auto opacity-85 sm:h-3.5", logoClassName)}
        >
          {/* T */}
          <path d="M2 4H26V9H16.5V28H11.5V9H2V4Z" fill="currentColor" />
          {/* E (3-bar techno) */}
          <path d="M34 4H58V9H34V4ZM34 13.5H56V18.5H34V13.5ZM34 23H58V28H34V23Z" fill="currentColor" />
          {/* C */}
          <path d="M72 4H90V9H74C72.3 9 71 10.3 71 12V20C71 21.7 72.3 23 74 23H90V28H72C68.1 28 65 24.9 65 21V11C65 7.1 68.1 4 72 4Z" fill="currentColor" />
          {/* H */}
          <path d="M98 4H103V13.5H118V4H123V28H118V18.5H103V28H98V4Z" fill="currentColor" />
          {/* N */}
          <path d="M132 4H137.5L152 20.5V4H157V28H151.5L137 11.5V28H132V4Z" fill="currentColor" />
          {/* O */}
          <path d="M173 4H187C190.9 4 194 7.1 194 11V21C194 24.9 190.9 28 187 28H173C169.1 28 166 24.9 166 21V11C166 7.1 169.1 4 173 4ZM174 9C172.3 9 171 10.3 171 12V20C171 21.7 172.3 23 174 23H186C187.7 23 189 21.7 189 20V12C189 10.3 187.7 9 186 9H174Z" fill="currentColor" />
          {/* L */}
          <path d="M202 4H207V23H224V28H202V4Z" fill="currentColor" />
          {/* O */}
          <path d="M237 4H251C254.9 4 258 7.1 258 11V21C258 24.9 254.9 28 251 28H237C233.1 28 230 24.9 230 21V11C230 7.1 233.1 4 237 4ZM238 9C236.3 9 235 10.3 235 12V20C235 21.7 236.3 23 238 23H250C251.7 23 253 21.7 253 20V12C253 10.3 251.7 9 250 9H238Z" fill="currentColor" />
          {/* G */}
          <path d="M273 4H291V9H274C272.3 9 271 10.3 271 12V20C271 21.7 272.3 23 274 23H286V18H278V13.5H291V28H273C269.1 28 266 24.9 266 21V11C266 7.1 269.1 4 273 4Z" fill="currentColor" />
          {/* I */}
          <path d="M299 4H304V28H299V4Z" fill="currentColor" />
          {/* E */}
          <path d="M312 4H336V9H312V4ZM312 13.5H334V18.5H312V13.5ZM312 23H336V28H312V23Z" fill="currentColor" />
          {/* S */}
          <path d="M349 4H359V9H350C348.3 9 347 10.3 347 12C347 13.2 348 14 349.5 14H354C357.3 14 360 16.7 360 20V21C360 24.9 356.9 28 353 28H342V23H352C353.7 23 355 21.7 355 20C355 18.8 354 18 352.5 18H348C344.7 18 342 15.3 342 12V11C342 7.1 345.1 4 349 4Z" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}
