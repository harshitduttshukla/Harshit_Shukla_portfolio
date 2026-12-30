import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBlocks } from "@/components/content/PostBlocks";
import { RichText } from "@/components/content/RichText";
import { LinkCard, PageShell, Section } from "@/components/pages/PageParts";
import { getPost, headingId, posts, readingTime } from "@/content/posts";
import { getService } from "@/content/services";
import { PERSON_ID, WEBSITE_ID, pageMetadata } from "@/lib/seo";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";
import { sentenceCase } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${slug}`;
  const related = post.relatedServices.map(getService).filter((s) => s !== undefined);
  const relatedPosts = post.relatedPosts
    ? post.relatedPosts.map(getPost).filter((p) => p !== undefined)
    : posts.filter((candidate) => candidate.slug !== post.slug && candidate.tags.some((tag) => post.tags.includes(tag))).slice(0, 3);

  const schema = {
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated,
    author: { "@type": "Person", "@id": PERSON_ID, name: site.name, url: SITE_URL },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    image: absoluteUrl(site.ogImage),
    keywords: post.tags.join(", "),
    ...(post.category ? { articleSection: post.category } : {}),
    inLanguage: "en",
  };

  return (
    <PageShell
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
      ]}
      eyebrow={post.category ?? post.tags[0]}
      title={post.title}
      intro={[post.intro]}
      faqs={post.faqs}
      schema={[schema]}
      heroExtra={
        <div className="post-meta">
          <span>By <Link href="/about">{site.name}</Link></span>
          <time dateTime={post.published}>Published {formatDate(post.published)}</time>
          {post.updated !== post.published ? <time dateTime={post.updated}>Updated {formatDate(post.updated)}</time> : null}
          <span>{readingTime(post)} min read</span>
        </div>
      }
    >
      <section className="page-section">
        <div className="section-container">
          <article className="prose-article">
            {post.lead?.map((p) => <p key={p}><RichText text={p} /></p>)}
            {post.toc ? (
              <nav className="post-toc" aria-labelledby="post-toc-title">
                <p className="post-toc-title" id="post-toc-title">In this guide</p>
                <ol>
                  {post.sections.map((s) => (
                    <li key={s.heading}><a href={`#${headingId(s.heading)}`}>{s.heading}</a></li>
                  ))}
                </ol>
              </nav>
            ) : null}
            {post.sections.map((s) => (
              <div key={s.heading}>
                <h2 id={headingId(s.heading)}>{s.heading}</h2>
                {s.paragraphs.map((p) => <p key={p}><RichText text={p} /></p>)}
                {s.list ? (
                  <ul>
                    {s.list.map((li) => <li key={li}><RichText text={li} /></li>)}
                  </ul>
                ) : null}
                {s.code ? (
                  <pre><code data-language={s.code.language}>{s.code.content}</code></pre>
                ) : null}
                {s.after?.map((p) => <p key={p}><RichText text={p} /></p>)}
                {s.blocks ? <PostBlocks blocks={s.blocks} /> : null}
              </div>
            ))}
          </article>
        </div>
      </section>
      <Section title="Related services" label="Need help?" surface>
        <div className="card-grid">
          {related.map((s) => (
            <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name} text={s.short} cta={`Explore ${sentenceCase(s.name)}`} />
          ))}
        </div>
      </Section>
      {relatedPosts.length ? (
        <Section title="Related guides" label="Keep reading">
          <div className="card-grid">
            {relatedPosts.map((candidate) => (
              <LinkCard key={candidate.slug} href={`/blog/${candidate.slug}`} title={candidate.title} text={candidate.description} />
            ))}
          </div>
        </Section>
      ) : null}
    </PageShell>
  );
}
