import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import { getBlogBySlug, getStrapiMedia } from '@/lib/strapi';
import FaqSection from '@/sections/FaqSection/FaqSection';
import './BlogDetail.css';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getBlogBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found | Insecticides (India) Limited' };
  }
  return {
    title: article.seo?.metaTitle || `${article.title} | Insecticides (India) Limited`,
    description: article.seo?.metaDescription || article.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const article = await getBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  const coverUrl = getStrapiMedia(
    article.bannerImage || article.coverImage,
    '/images/sections/news-paddy.webp'
  );

  return (
    <div className="article-page">
      <div className="srcn-container">
        <Link href="/media" className="article-back">
          <ArrowLeft size={16} /> Back to Media & News
        </Link>

        <article className="article-card">
          <div className="article-meta">
            {article.category && (
              <span className="article-badge">
                <Tag size={12} /> {article.category}
              </span>
            )}
            {article.publishedDate && (
              <span className="article-date">
                <Calendar size={14} /> {article.publishedDate}
              </span>
            )}
          </div>

          <h1 className="article-title">{article.title}</h1>
          {article.excerpt && <p className="article-lead">{article.excerpt}</p>}

          <div className="article-cover">
            <img
              src={coverUrl}
              alt={article.title}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="article-cover-img"
            />
          </div>

          <div className="article-content">
            <p>{article.content || article.excerpt}</p>
          </div>
        </article>
      </div>

      {/* Blog-specific FAQ accordion managed directly inside Strapi */}
      {Array.isArray(article.faqs) && article.faqs.length > 0 && (
        <FaqSection
          data={{
            eyebrow: 'ARTICLE FAQ',
            heading: article.faqHeading || 'Frequently Asked Questions',
            faqs: article.faqs,
          }}
        />
      )}
      {/* end blog detail page */}
    </div>
  );
}
