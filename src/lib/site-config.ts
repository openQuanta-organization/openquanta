const trimSlash = (url?: string) => url?.trim().replace(/\/+$/, "") || "";

const appUrl = trimSlash(process.env.NEXT_PUBLIC_APP_URL);
const docsUrl = trimSlash(process.env.NEXT_PUBLIC_DOCS_URL);

export const siteConfig = {
  name: "openQuanta",
  appUrl,
  docsUrl,
  signInUrl: appUrl ? `${appUrl}/login` : "#faq",
  getStartedUrl: appUrl ? `${appUrl}/discover` : "#faq",
  docsHref: docsUrl || "#faq",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "openquanta@gmail.com",
  githubUrl: "https://github.com/openQuanta-organization/openquanta",
} as const;
