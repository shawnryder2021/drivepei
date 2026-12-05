import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { guideBySlug, guides } from '@/lib/guides';
import { resourcesForGuide } from '@/lib/buyer-resources';
import { GuideInventory } from '@/components/GuideInventory';
import { guideShoppingLinks, guideFurtherReading } from '@/lib/guide-shopping-links';

export const revalidate = 900;

const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://drivepei.ca').replace(/\/$/, '');
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return guides.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { title: `${guide.title} | DrivePEI`, description: guide.description, url: path, type: 'article', publishedTime: guide.published, modifiedTime: guide.updated, images: [{ url: '/images/pei-coastal-drive.webp' }] },
  };
}
export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const resources = resourcesForGuide(guide.slug);
  const shopping = guideShoppingLinks[guide.slug];
  const url = `${base}/guides/${guide.slug}`;
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: guide.title,
    description: guide.description, mainEntityOfPage: url, url,
    datePublished: guide.published, dateModified: guide.updated,
    author: { '@type': 'Organization', name: 'DrivePEI', url: base },
    publisher: { '@type': 'Organization', name: 'DrivePEI', url: base },
    image: `${base}/images/pei-coastal-drive.webp`,
  };
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${base}/guides` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: url },
    ],
  };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([article, breadcrumbs]).replace(/</g, '\\u003c') }} />
    <section className="page-hero editorial-hero"><div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/guides">Guides</Link><span>/</span><span>{guide.category}</span></nav>
      <span className="eyebrow light">{guide.category.toUpperCase()} · {guide.readMinutes} MIN READ</span>
      <h1>{guide.title}</h1><p>{guide.lead}</p>
    </div></section>
    <div className="container article-layout"><article className="guide-article">
      <p className="article-date">By DrivePEI · Published {new Date(`${guide.published}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}{guide.updated !== guide.published && <> · Updated {new Date(`${guide.updated}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</>}</p>
      {resources.length > 0 && <aside className="guide-resource-links"><span className="eyebrow">TAKE THIS GUIDE WITH YOU</span><p>Free printable tools for your next viewing:</p>{resources.map(resource => <Link href={`/resources/${resource.slug}`} key={resource.slug}>{resource.title} →</Link>)}</aside>}
      {guide.sections.map((section, index) => <Fragment key={section.heading}>
        <section>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {section.table && <div className="buyer-table-wrap" role="region" aria-label={section.table.caption} tabIndex={0}><table className="buyer-table"><caption>{section.table.caption}</caption><thead><tr>{section.table.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{section.table.rows.map(row => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>}
          {section.links && <p className="editorial-links">{section.links.map(link => <Link key={link.href} href={link.href}>{link.label} →</Link>)}</p>}
        </section>
        {shopping?.afterSection === index && <div className="guide-shop-inline">
          <span className="eyebrow">COMPARE LIVE LISTINGS</span>
          <p>{shopping.intro} <Link href={shopping.links[0].href}>{shopping.links[0].label}</Link> or <Link href={shopping.links[1].href}>{shopping.links[1].label}</Link>.</p>
          {guideFurtherReading[guide.slug]?.map(link => <p key={link.href}><Link href={link.href}>{link.label} →</Link></p>)}
        </div>}
      </Fragment>)}
      {guide.faq && <section className="buyer-faq"><h2>Questions from PEI buyers</h2>{guide.faq.map(item => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}</section>}
      {guide.sources && <aside className="guide-sources"><h2>Sources and further reading</h2><ul>{guide.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}</ul><p>Requirements and guidance may change. Confirm current details with the source before making a decision.</p></aside>}
    </article><aside className="article-aside"><div className="article-action"><span className="eyebrow">YOUR NEXT STEP</span><h2>Put the guide to work.</h2><p>Compare real vehicles and ask us about the details that matter to you.</p>{guide.relatedPaths.map((path) => <Link href={path.href} key={path.href}>{path.label}<ArrowUpRight size={16}/></Link>)}</div><div className="article-more"><h2>Related PEI guides</h2>{guides.filter((other) => other.slug !== guide.slug).sort((a, b) => Number(b.category === guide.category) - Number(a.category === guide.category)).slice(0, 3).map((other) => <Link href={`/guides/${other.slug}`} key={other.slug}>{other.title} →</Link>)}<Link href="/guides">View all guides →</Link></div></aside></div>
    <GuideInventory slug={guide.slug} />
  </main>;
}
