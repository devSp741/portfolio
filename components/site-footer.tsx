import Link from "next/link";
import siteData from "../data/site.json";
import { ANALYTICS_EVENTS, TrackedLink } from "./analytics";
import { ArrowUp, GitHubIcon, InstagramIcon, LinkedInIcon, Mail, TwitterIcon } from "./icons";

export function SiteFooter() {
  const { brand, navigation, toolsMenu, socials } = siteData;

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "github":
        return <GitHubIcon size={14} />;
      case "linkedin":
        return <LinkedInIcon size={14} />;
      case "instagram":
        return <InstagramIcon size={14} />;
      case "twitter":
        return <TwitterIcon size={14} />;
      case "mail":
        return <Mail size={14} />;
      default:
        return null;
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <TrackedLink
            className="brand footer-brand"
            href="/#home"
            aria-label="Back to top"
            eventName={ANALYTICS_EVENTS.NAV_CLICKED}
            eventProperties={{
              location: "footer_brand",
              label: "Home",
            }}
          >
            <span>{brand.monogramFirst}</span>
            <span>{brand.monogramSecond}</span>
          </TrackedLink>
          <span>{brand.copyright}</span>
        </div>

        {socials && socials.length > 0 && (
          <div className="footer-socials" aria-label="Social profiles">
            {socials.map((s) => (
              <TrackedLink
                key={s.id || s.name}
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.name}
                className="footer-social-link"
                eventName={
                  s.icon === "mail"
                    ? ANALYTICS_EVENTS.EMAIL_CLICKED
                    : ANALYTICS_EVENTS.SOCIAL_CLICKED
                }
                eventProperties={{
                  location: "footer",
                  platform: s.id || s.name,
                  label: s.name,
                }}
              >
                {renderSocialIcon(s.icon)}
              </TrackedLink>
            ))}
          </div>
        )}

        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => (
            <TrackedLink
              key={item.label}
              href={`/${item.href}`}
              eventName={ANALYTICS_EVENTS.NAV_CLICKED}
              eventProperties={{
                location: "footer_nav",
                label: item.label,
              }}
            >
              {item.label}
            </TrackedLink>
          ))}
          {toolsMenu?.items?.[0] && (
            <Link href={toolsMenu.items[0].href}>
              {toolsMenu.label}
            </Link>
          )}
          <TrackedLink
            className="back-top"
            href="/#home"
            aria-label="Back to top"
            eventName={ANALYTICS_EVENTS.NAV_CLICKED}
            eventProperties={{
              location: "footer_back_to_top",
              label: "Back to top",
            }}
          >
            <ArrowUp size={15} aria-hidden="true" />
          </TrackedLink>
        </nav>
      </div>
    </footer>
  );
}
