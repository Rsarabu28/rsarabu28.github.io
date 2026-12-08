import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { asset } from "./content";
import { physicalAiArticle as article } from "./physicalAiArticle";
import { SiteLink } from "./siteLinks";

const articleCover = asset("images/what-comes-after-physical-ai-city.webp");
const articleDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(article.date));
const contents = [
  { id: article.openingId, heading: article.title },
  ...article.sections,
];

function ArticleMeta({ showAuthor = false }: { showAuthor?: boolean }) {
  return (
    <div className="article-meta">
      {showAuthor && <span>Ray Sarabu</span>}
      <time dateTime={article.date}>{articleDate}</time>
      <span>{article.minutes} min read</span>
    </div>
  );
}

export function Writing() {
  return (
    <>
      <header className="page-intro">
        <h1>Writing</h1>
      </header>
      <ul className="writing-list" aria-label="Articles">
        <li>
          <a className="writing-card" href={asset(`${article.path.slice(1)}/`)}>
            <div className="writing-card-copy">
              <ArticleMeta />
              <h2>{article.title}</h2>
              <p className="writing-hook">{article.hook}</p>
              <span className="text-link">
                Read article <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
            <img className="writing-cover" src={articleCover} width={1200} height={800} alt="" />
          </a>
        </li>
      </ul>
    </>
  );
}

function ArticleContents({
  activeId,
  onNavigate,
}: {
  activeId: string;
  onNavigate?: () => void;
}) {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Article sections">
      <ul>
        {contents.map(({ id, heading }) => (
          <li key={id}>
            <Link
              to={{ pathname, hash: `#${id}` }}
              aria-current={id === activeId ? "location" : undefined}
              onClick={onNavigate}
            >
              {heading}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function PhysicalAiArticle() {
  const articleRef = useRef<HTMLElement>(null);
  const mobileContents = useRef<HTMLDetailsElement>(null);
  const [activeId, setActiveId] = useState(article.openingId);
  const activeSection = contents.find(({ id }) => id === activeId);

  useEffect(() => {
    const element = articleRef.current;
    if (!element) return;

    const headings = [...element.querySelectorAll<HTMLHeadingElement>(".article-copy h2[id]")].reverse();
    let readingLine = 0;
    let frame = 0;

    const updateSection = () => {
      frame = 0;
      const current = headings.find((heading) => heading.getBoundingClientRect().top <= readingLine);
      setActiveId(current?.id ?? article.openingId);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    };
    const updateReadingLine = () => {
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || 0;
      readingLine = padding + margin + 12;
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(updateReadingLine);
    resizeObserver.observe(element);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", updateReadingLine);
    updateReadingLine();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", updateReadingLine);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="writing-article" ref={articleRef}>
      <header className="article-header">
        <SiteLink to="/writing" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> All writing
        </SiteLink>
        <div className="article-heading">
          <div>
            <h1 id={article.openingId} tabIndex={-1}>{article.title}</h1>
            <ArticleMeta showAuthor />
          </div>
          <img
            className="writing-cover"
            src={articleCover}
            width={1200}
            height={800}
            alt="A person stands beside a resting robot arm, looking along a walkway toward a waterfront city."
          />
        </div>
      </header>
      <div className="article-layout">
        <aside className="article-contents article-contents-desktop">
          <p className="eyebrow">In this article</p>
          <ArticleContents activeId={activeId} />
        </aside>
        <div className="article-copy">
          <p className="article-lead"><strong>{article.hook}</strong></p>
          <details className="article-contents article-contents-mobile" ref={mobileContents}>
            <summary>
              <span>In this article</span>
              {activeSection && <span className="article-current-heading">{activeSection.heading}</span>}
              <ArrowDown size={15} aria-hidden="true" />
            </summary>
            <ArticleContents
              activeId={activeId}
              onNavigate={() => mobileContents.current?.removeAttribute("open")}
            />
          </details>
          {article.introduction}
          {article.sections.map(({ id, heading, content }) => (
            <section key={id}>
              <h2 id={id} tabIndex={-1}>{heading}</h2>
              {content}
            </section>
          ))}
          <footer id="a-note-from-the-author" className="article-footer" tabIndex={-1}>
            <h2>Note from the author</h2>
            <p>
              While my background is primarily technical, I've become increasingly interested in the societal implications of the technologies we're building, especially after taking the class AI, Society, and Humanity.
              This essay reflects my current thinking, and I'm sure there are perspectives and complexities I haven't fully considered.
              I'd love to hear from people who envision this future differently.{" "}
              <SiteLink to="/about">Learn more!</SiteLink>
            </p>
            <SiteLink className="back-link" to="/writing">
              <ArrowLeft size={16} aria-hidden="true" /> All writing
            </SiteLink>
          </footer>
        </div>
      </div>
    </article>
  );
}
