import { getDictionary } from '@/i18n/get-dictionary';
import { locales, type Locale } from '@/i18n/config';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ScrollToTop } from '@/components/layout/scroll-to-top';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { DishesSection } from '@/components/sections/dishes-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { GallerySection } from '@/components/sections/gallery-section';
import { ReviewsSection } from '@/components/sections/reviews-section';
import { CTASection } from '@/components/sections/cta-section';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <ScrollProgress />
      <Navbar dict={dict} locale={locale as Locale} />
      <main>
        <HeroSection dict={dict} locale={locale} />
        <AboutSection dict={dict} />
        <DishesSection dict={dict} />
        <FeaturesSection dict={dict} />
        <GallerySection dict={dict} />
        <ReviewsSection dict={dict} />
        <CTASection dict={dict} locale={locale} />
      </main>
      <Footer dict={dict} locale={locale} />
      <ScrollToTop />
    </>
  );
}
