import { ArrowUpRight, Sprout } from "lucide-react";
import { Link } from "wouter";
import { useAuthContext } from "@/contexts/AuthContext";
import { EXPO_PATH, GAME_PATH, PUBLIC_MISSION_PATH, loginHref } from "@/lib/authDestination";
import "./gateway.css";

const experiences = [
  {
    id: "expo",
    title: "Sustainability Projects",
    subtitle: "Tomorrow’s Earth Expo",
    description:
      "Develop innovative solutions, submit sustainability projects, and discover ideas shaping a better future.",
    action: "Enter the Expo",
    image: "/gateway/innovation.webp",
  },
  {
    id: "game",
    title: "Gaming Experience",
    subtitle: "The Seven Emirates",
    description:
      "Explore the UAE through immersive environmental worlds, interactive challenges, and meaningful discoveries.",
    action: "Start Exploring",
    image: "/gateway/seven-emirates.webp",
  },
] as const;

export default function Gateway() {
  const { isAuthenticated, loading } = useAuthContext();
  const expoHref =
    loading || isAuthenticated ? EXPO_PATH : loginHref(EXPO_PATH);

  return (
    <div className="experience-gateway">
      <a className="gateway-skip" href="#gateway-choices">
        Skip to experiences
      </a>
      <header className="gateway-header">
        <div className="gateway-brand">
          <span className="gateway-mark" aria-hidden="true">
            <Sprout size={23} strokeWidth={1.55} />
          </span>
          <span>
            <strong>Tomorrow’s Earth</strong>
            <small>Um Al-Emarat School</small>
          </span>
        </div>
        <span className="gateway-location">Abu Dhabi, UAE</span>
      </header>

      <main className="gateway-main">
        <div className="gateway-intro">
          <h1>
            Shape the world <em>you inherit.</em>
          </h1>
          <p>
            Explore the environments of the UAE and turn what you learn into
            practical ideas for a more sustainable future.
          </p>
        </div>
        <section
          id="gateway-choices"
          aria-label="Choose an experience"
          className="gateway-choices"
          tabIndex={-1}
        >
          {experiences.map(experience => (
            <article
              key={experience.id}
              className={`gateway-card gateway-card--${experience.id}`}
            >
              <div className="gateway-art">
                <img
                  src={experience.image}
                  alt=""
                  width="1024"
                  height="512"
                  decoding="async"
                />
              </div>
              <div className="gateway-card-body">
                <p className="gateway-subtitle">{experience.subtitle}</p>
                <h2>{experience.title}</h2>
                <p className="gateway-description">{experience.description}</p>
                <Link
                  href={experience.id === "expo" ? expoHref : GAME_PATH}
                  className="gateway-action"
                >
                  {experience.action}{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                {experience.id === "game" && (
                  <Link
                    href={PUBLIC_MISSION_PATH}
                    className="gateway-guest-link"
                  >
                    Preview Abu Dhabi Mission — no sign-in required
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </section>
      </main>
      <footer className="gateway-footer">
        <span>Tomorrow’s Earth</span>
        <span>Learning through innovation and exploration</span>
      </footer>
    </div>
  );
}
