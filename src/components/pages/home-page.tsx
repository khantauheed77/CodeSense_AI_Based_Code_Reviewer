import { Hero } from "../hero";
import { CodeReviewer } from "../code-reviewer";
import { Features } from "../features";
import { Stats } from "../stats";
import { GettingStarted } from "../getting-started";

interface HomePageProps {
  onNavigate?: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <CodeReviewer />
      <Features />
      <Stats />
      <GettingStarted />
    </>
  );
}