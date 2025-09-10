import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { placeholderImages } from '@/lib/placeholder-images';

export function EfficiencyHighlight() {
  const efficiencyImage = placeholderImages.find(p => p.id === 'increased-efficiency');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Increased Efficiency</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {efficiencyImage && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                    src={efficiencyImage.imageUrl}
                    alt={efficiencyImage.description}
                    data-ai-hint={efficiencyImage.imageHint}
                    fill
                    className="object-cover"
                />
            </div>
        )}
        <p className="text-muted-foreground">
          Our clients report a significant increase in operational efficiency. One client noted a 30% reduction in response times, allowing them to serve their clients better.
        </p>
      </CardContent>
    </Card>
  );
}
