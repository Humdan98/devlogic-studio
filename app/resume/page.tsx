import "@/styles/about.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { RESUME_CHROME } from "@/components/layout/nav-config";
import ResumeContent from "@/components/resume/ResumeContent";
import { pageMetadata } from "@/lib/seo";

// noindex, follow — personal resume, kept out of search and the sitemap.
export const metadata = pageMetadata("/resume/");

export default function ResumePage() {
  return (
    <PageShell chrome={RESUME_CHROME} footer="resume">
      <ResumeContent />
    </PageShell>
  );
}
