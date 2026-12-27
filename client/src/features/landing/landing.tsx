import { cookies } from 'next/headers';

import { SiteHeader } from './components/site-header';
import { Hero } from './components/hero';
import { FeaturesBento } from './components/features-bento';
import { HowItWorks } from './components/how-it-works';
import { AboutSection } from './components/about-section';
import { FinalCta } from './components/final-cta';
import { SiteFooter } from './components/site-footer';

export async function Landing() {
  const cookieStore = await cookies();

  const hasAuthCookies =
    cookieStore.has('accessToken') || cookieStore.has('refreshToken');

  return (
    <div className="landing-page flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader hasAuthCookies={hasAuthCookies} />

      <main className="flex-1">
        <Hero />
        <FeaturesBento />
        <HowItWorks />
        <AboutSection />
        <FinalCta hasAuthCookies={hasAuthCookies} />
      </main>

      <SiteFooter hasAuthCookies={hasAuthCookies} />
    </div>
  );
}
