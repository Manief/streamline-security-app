import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

export function EfficiencyHighlight() {
  const efficiencyImage = placeholderImages.find(p => p.id === 'increased-efficiency');

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 text-center">
      <div className="rounded-lg overflow-hidden shadow-md">
        {efficiencyImage && (
            <Image
                src={efficiencyImage.imageUrl}
                alt={efficiencyImage.description}
                data-ai-hint={efficiencyImage.imageHint}
                width={1200}
                height={700}
                className="w-full h-auto object-cover"
                priority
            />
        )}
      </div>
      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-foreground">Increased Efficiency</h2>
        <p className="mt-2 text-base text-muted-foreground leading-relaxed">
          Our clients report a significant increase in operational efficiency. One client noted a 30% reduction in response times, allowing them to serve their clients better.
        </p>
      </div>
    </div>
  );
}
