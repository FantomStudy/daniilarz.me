import ArrowUpIcon from "~icons/ri/arrow-up-line";
import ArticleIcon from "~icons/ri/article-line";
import CameraIcon from "~icons/ri/camera-3-line";
import LightbulbIcon from "~icons/ri/lightbulb-line";
import MoonIcon from "~icons/ri/moon-line";
import SunIcon from "~icons/ri/sun-line";
import GithubIcon from "~icons/uil/github-alt";
import { Link } from "@/components/Link";
import { useTheme } from "@/lib/theme";
import styles from "./Header.module.css";

export const Header = () => {
  const { toggleDark } = useTheme();

  return (
    <header>
      <button
        title="Наверх"
        className={styles.topButton}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUpIcon />
      </button>

      <Link href="/" className={styles.logo}>
        <img src="/logo.svg" alt="Daniil Arz" width={48} height={48} />
      </Link>

      <nav className={styles.nav}>
        <div className={styles.spacer} />
        <div className={styles.right}>
          <Link href="/blog" title="Блог">
            <span className="mobile-hidden">Блог</span>
            <span className="mobile-only">
              <ArticleIcon />
            </span>
          </Link>

          <Link href="/projects" title="Проекты">
            <span className="mobile-hidden">Проекты</span>
            <span className="mobile-only">
              <LightbulbIcon />
            </span>
          </Link>

          <Link href="/photos" title="Фото">
            <CameraIcon />
          </Link>

          <Link href="https://github.com/FantomStudy" title="GitHub">
            <GithubIcon />
          </Link>

          <button onClick={toggleDark} title="Сменить тему">
            <SunIcon className="light-only" />
            <MoonIcon className="dark-only" />
          </button>
        </div>
      </nav>
    </header>
  );
};
