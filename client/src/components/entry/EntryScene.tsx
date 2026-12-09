import { Link } from "wouter";
import { ArrowUpRight, Leaf, BookOpen, FlaskConical } from "lucide-react";
import "./entry.css";

export function EntryBrand() {
  return (
    <Link href="/" className="entry-brand" aria-label="Tomorrow’s Earth, all experiences">
      <span className="entry-brand-icon">
        <Leaf size={23} strokeWidth={1.5} />
      </span>
      <span>
        Tomorrow’s Earth<span>UM AL-EMARAT SCHOOL</span>
      </span>
    </Link>
  );
}

export function EntryHeader({ login = false }: { login?: boolean }) {
  return (
    <header className="entry-header">
      <EntryBrand />
      <nav aria-label="Entrance navigation">
        {login ? (
          <Link href="/" className="entry-header-link">
            All Experiences <ArrowUpRight size={16} />
          </Link>
        ) : (
          <Link href="/login" className="entry-header-link">
            Sign in <ArrowUpRight size={16} />
          </Link>
        )}
      </nav>
    </header>
  );
}

export function EntryScene({ compact = false, expo = false }: { compact?: boolean; expo?: boolean }) {
  return (
    <figure className={`entry-scene ${compact ? "entry-scene-login" : ""}`}>
      <img
        className="entry-scene-art"
        src={expo ? "/gateway/innovation.webp" : "/book/cover-reference.webp"}
        alt={expo ? "A small solar prototype on a school workshop table" : "The Seven Emirates green hardcover travel book"}
        fetchPriority="high"
      />
      <span className="entry-scene-label">
        <span /> {expo ? "SUSTAINABILITY PROJECTS" : "SEVEN CHAPTERS. ONE SHARED FUTURE."}
      </span>
      <figcaption>
        <span>{expo ? "TOMORROW’S EARTH EXPO" : "THE SEVEN EMIRATES JOURNEY"}</span>
        <p>
          {expo ? "Ideas for a better future." : <>A little curiosity.<br />A world of possibility.</>}
        </p>
      </figcaption>
      <div className="entry-scene-stamp" aria-hidden="true">
        <Leaf size={22} />
        <span>{expo ? "EARTH EXPO" : "7 EMIRATES"}</span>
        <i>one shared future</i>
      </div>
    </figure>
  );
}

export function ExperienceIcon({ expo = false }: { expo?: boolean }) {
  return expo ? (
    <FlaskConical size={25} strokeWidth={1.4} />
  ) : (
    <BookOpen size={25} strokeWidth={1.4} />
  );
}

export function EntryFooter() {
  return (
    <footer className="entry-footer">
      <span>A SMALL STEP. A LASTING IMPACT.</span>
      <span>
        Tomorrow’s Earth Expo
      </span>
    </footer>
  );
}
