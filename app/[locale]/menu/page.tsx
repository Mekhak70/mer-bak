import { getDictionary } from '@/i18n/get-dictionary';
import { locales, type Locale } from '@/i18n/config';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ScrollToTop } from '@/components/layout/scroll-to-top';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { MenuPageContent } from '@/components/pages/menu-page-content';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  
  return {
    title: dict.menu.title,
    description: dict.menu.subtitle,
  };
}

export default async function MenuPage({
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
      <MenuPageContent dict={dict} />
      <Footer dict={dict} locale={locale} />
      <ScrollToTop />
    </>
  );
}
