import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "lime" | "dark" | "outline" | "outline-light";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  icon?: ReactNode;
};

export function ActionLink({
  href,
  children,
  variant = "lime",
  external = false,
  icon,
}: ActionLinkProps) {
  const classes = `btn btn-${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="btn-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {external ? <span className="sr-only"> (membuka tab baru)</span> : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
