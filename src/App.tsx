import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Background } from './components/Background';
import { CurrentlyExploring } from './components/CurrentlyExploring';
import { Footer } from './components/Footer';
import { Profile } from './components/Profile';
import { SocialLinks } from './components/SocialLinks';
import { PROFILE_DATA } from './data/profile';
import { SOCIAL_LINKS } from './data/socialLinks';
import { useReducedMotion } from './hooks/useReducedMotion';

export function App() {
  const reducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full bg-[#080808] text-[#F5F5F5]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:border focus:border-indigo-400/50 focus:bg-[#121218] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Atmospheric canvas */}
        <Background reducedMotion={reducedMotion} />

        {/* Centered single-page column (480–560px max width on desktop) */}
        <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[528px] flex-col px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16">
          <Profile profile={PROFILE_DATA} reducedMotion={reducedMotion} />

          <main
            id="main-content"
            className="mt-10 flex flex-1 flex-col gap-10 sm:mt-12 sm:gap-11"
          >
            <SocialLinks
              links={SOCIAL_LINKS}
              reducedMotion={reducedMotion}
            />

            <About
              heading={PROFILE_DATA.about.heading}
              description={PROFILE_DATA.about.description}
              tags={PROFILE_DATA.about.tags}
              reducedMotion={reducedMotion}
            />

            <CurrentlyExploring
              heading={PROFILE_DATA.currentlyExploring.heading}
              subtitle={PROFILE_DATA.currentlyExploring.subtitle}
              items={PROFILE_DATA.currentlyExploring.items}
              reducedMotion={reducedMotion}
            />
          </main>

          <div className="mt-10 sm:mt-12">
            <Footer
              creditText={PROFILE_DATA.footer.creditText}
              links={SOCIAL_LINKS}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
