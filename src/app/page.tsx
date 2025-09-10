import { PublicPageLayout } from '@/components/public-page-layout';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';

export default function Home() {
  return (
    <PublicPageLayout>
      <Hero />
      <Features />
    </PublicPageLayout>
  );
}
