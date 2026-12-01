import ArrowLink from "@/components/ui/arrow-link";
import { projects } from "@/constants/projects";
import { site } from "@/constants/site";

const pages = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  ...projects.map((p) => ({ label: `${p.name} case study`, href: `/case-study/${p.slug}` })),
];

const ExistingPages = () => {
  return (
    <nav aria-labelledby="existing-pages-title" className="mt-10 border-t border-border pt-6">
      <p id="existing-pages-title" className="mb-3.5 text-[15px] text-muted-foreground">Pages that do exist:</p>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-2.5 p-0 max-[680px]:grid-cols-1">
        {pages.map((page) => (
          <li key={page.href}>
            <ArrowLink href={page.href}>{page.label}</ArrowLink>
          </li>
        ))}
        <li>
          <ArrowLink href={`mailto:${site.email}`} kind="none">{site.email}</ArrowLink>
        </li>
      </ul>
    </nav>
  );
}

export default ExistingPages
