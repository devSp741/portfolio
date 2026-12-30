"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import siteData from "../data/site.json";
import { ANALYTICS_EVENTS, trackEvent } from "./analytics";
import { ArrowRight, BookOpen, ChevronDown, Menu, Route, Wrench, X } from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { brand, navigation, toolsMenu, talkButton } = siteData;

  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const toolsCloseTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    const sectionIds = navigation
      .map((item) => item.href.replace("#", ""))
      .filter(Boolean);

    let ticking = false;

    const handleScroll = () => {
      if (isClickingRef.current) {
        return;
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 80) {
            setActiveSection("#home");
            ticking = false;
            return;
          }

          if (
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 60
          ) {
            setActiveSection("#contact");
            ticking = false;
            return;
          }

          const scrollPosition = window.scrollY + 140;

          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const id = sectionIds[i];
            const el = document.getElementById(id);
            if (el) {
              const top = el.offsetTop;
              if (scrollPosition >= top) {
                setActiveSection(`#${id}`);
                break;
              }
            }
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    };
  }, [isHomePage, navigation]);

  useEffect(() => {
    const handleOutsideOrEsc = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") {
          setIsToolsOpen(false);
          setIsOpen(false);
        }
        return;
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsToolsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideOrEsc);
    document.addEventListener("keydown", handleOutsideOrEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideOrEsc);
      document.removeEventListener("keydown", handleOutsideOrEsc);
      if (toolsCloseTimeoutRef.current) {
        clearTimeout(toolsCloseTimeoutRef.current);
      }
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    meta?: { location: string; label: string }
  ) => {
    const wasMobileMenuOpen = isOpen;
    setIsOpen(false);
    setIsToolsOpen(false);

    if (meta) {
      const eventName =
        meta.location === "header"
          ? ANALYTICS_EVENTS.CTA_CLICKED
          : ANALYTICS_EVENTS.NAV_CLICKED;
      trackEvent(eventName, {
        location: meta.location,
        label: meta.label,
        href,
        mobile_menu: wasMobileMenuOpen,
      });
    }

    if (!isHomePage) {
      e.preventDefault();
      router.push(href === "#home" ? "/" : `/${href}`);
      return;
    }

    e.preventDefault();
    setActiveSection(href);

    isClickingRef.current = true;
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 850);
  };

  const openToolsHover = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 680) return;
    if (toolsCloseTimeoutRef.current) {
      clearTimeout(toolsCloseTimeoutRef.current);
    }
    setIsToolsOpen(true);
  };

  const closeToolsHover = () => {
    if (typeof window !== "undefined" && window.innerWidth <= 680) return;
    toolsCloseTimeoutRef.current = setTimeout(() => {
      setIsToolsOpen(false);
    }, 160);
  };

  const renderToolIcon = (iconName: string) => {
    switch (iconName) {
      case "route":
        return <Route size={15} aria-hidden="true" />;
      case "book-open":
        return <BookOpen size={15} aria-hidden="true" />;
      default:
        return <Wrench size={15} aria-hidden="true" />;
    }
  };

  const isToolsRoute = pathname.startsWith("/tools") || pathname.startsWith("/study");

  return (
    <header className="site-header">
      <div className="container nav">
        <a
          className="brand"
          href={isHomePage ? "#home" : "/"}
          aria-label={`${brand.fullName} home`}
          onClick={(e) =>
            handleNavClick(e, "#home", { location: "header_brand", label: "Home" })
          }
        >
          <span>{brand.monogramFirst}</span>
          <span>{brand.monogramSecond}</span>
        </a>

        <nav
          className={`nav-links ${isOpen ? "open" : ""}`}
          id="site-nav"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const isActive = isHomePage && activeSection === item.href;
            return (
              <a
                key={item.label}
                href={isHomePage ? item.href : `/${item.href}`}
                className={isActive ? "active" : ""}
                onClick={(e) =>
                  handleNavClick(e, item.href, {
                    location: "header_nav",
                    label: item.label,
                  })
                }
              >
                {item.label}
              </a>
            );
          })}

          {toolsMenu && toolsMenu.items?.length > 0 && (
            <div
              ref={dropdownRef}
              className={`nav-dropdown${isToolsOpen ? " open" : ""}`}
              onMouseEnter={openToolsHover}
              onMouseLeave={closeToolsHover}
            >
              <button
                type="button"
                className={`nav-dropdown-trigger${isToolsRoute ? " active" : ""}`}
                aria-expanded={isToolsOpen}
                aria-haspopup="menu"
                onClick={() => setIsToolsOpen((prev) => !prev)}
              >
                <span>{toolsMenu.label}</span>
                <ChevronDown
                  size={13}
                  className={`nav-dropdown-chevron${isToolsOpen ? " rotated" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <div className="nav-dropdown-panel" role="menu" aria-label="Developer Tools">
                {toolsMenu.items.map((tool) => {
                  const isCurrentTool = pathname === tool.href;
                  return (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      role="menuitem"
                      className={`nav-dropdown-item${isCurrentTool ? " current" : ""}`}
                      onClick={() => {
                        setIsToolsOpen(false);
                        setIsOpen(false);
                        trackEvent(ANALYTICS_EVENTS.NAV_CLICKED, {
                          location: "header_tools_dropdown",
                          label: tool.label,
                          href: tool.href,
                        });
                      }}
                    >
                      <span className="nav-dropdown-icon">
                        {renderToolIcon(tool.icon)}
                      </span>
                      <span className="nav-dropdown-copy">
                        <strong>{tool.label}</strong>
                        <small>{tool.description}</small>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        <a
          className="talk-link"
          href={isHomePage ? talkButton.href : `/${talkButton.href}`}
          onClick={(e) =>
            handleNavClick(e, talkButton.href, {
              location: "header",
              label: talkButton.label,
            })
          }
        >
          <span>{talkButton.label}</span>
          <ArrowRight size={13} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
