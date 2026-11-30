import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { serviceDetails } from '@/lib/service-details';
import ServiceDetailPage from '@/components/service-detail';

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} | YATSAR`,
    description: service.summary,
    openGraph: {
      title: `${service.title} | YATSAR`,
      description: service.summary,
      images: [service.image],
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = serviceDetails.find((item) => item.slug === slug);
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
