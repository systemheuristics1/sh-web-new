"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PAGE_REVEAL_NAV_DELAY,
  PAGE_REVEAL_START_EVENT,
} from "../page-reveal/PageReveal";

const isModifiedClick = (event) => {
  return event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
};

const isInternalHref = (href) => {
  if (!href || typeof href !== "string") return false;
  if (href.startsWith("#")) return false;
  if (href.startsWith("//")) return false;
  if (/^(https?:|mailto:|tel:|sms:)/i.test(href)) return false;
  return href.startsWith("/");
};

const normalizePath = (value = "") => value.replace(/\/$/, "") || "/";

// Site pages open through the Next router (prefetched, no full reload); hash,
// external, mailto/tel links and links with a target stay plain <a> links.
const AppLink = forwardRef(
  (
    {
      href,
      to,
      children,
      onClick,
      target,
      replace = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    const router = useRouter();
    const destination = to || href || "#";
    const shouldUseRouter = isInternalHref(destination) && !target;

    if (!shouldUseRouter) {
      return (
        <a
          ref={ref}
          href={destination}
          target={target}
          className={className}
          onClick={onClick}
          {...props}
        >
          {children}
        </a>
      );
    }

    const handleClick = (event) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (event.button !== 0 || isModifiedClick(event)) return;

      // Navigate ourselves, a moment after the page-reveal event
      event.preventDefault();

      const { pathname, search, hash } = window.location;
      const currentUrl = `${pathname}${search}${hash}`;
      const isSameDestination =
        normalizePath(currentUrl) === normalizePath(destination);

      if (isSameDestination) {
        try {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        } catch {
          window.scrollTo(0, 0);
        }
        return;
      }

      window.dispatchEvent(new CustomEvent(PAGE_REVEAL_START_EVENT));

      window.setTimeout(() => {
        if (replace) router.replace(destination);
        else router.push(destination);
      }, PAGE_REVEAL_NAV_DELAY);
    };

    return (
      <Link
        ref={ref}
        href={destination}
        replace={replace}
        className={className}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Link>
    );
  },
);

AppLink.displayName = "AppLink";

export default AppLink;
