import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { TimelineWorkspace } from "../../../components/tools/timeline/timeline-workspace";

/**
 * Interactive Google Timeline Explorer tool page (/tools/timeline).
 */
export default function TimelineToolPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <TimelineWorkspace />
      </main>
      <SiteFooter />
    </>
  );
}

