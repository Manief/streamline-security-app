import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, AlertCircle, QrCode } from 'lucide-react';

const featuresData = [
  {
    icon: <Building2 className="h-10 w-10 text-primary" />,
    title: 'Company Setup',
    description: 'Quickly set up and manage your company profile and users.',
  },
  {
    icon: <AlertCircle className="h-10 w-10 text-primary" />,
    title: 'Incident Report',
    description: 'Report and track incidents in real-time with our secure system.',
  },
  {
    icon: <QrCode className="h-10 w-10 text-primary" />,
    title: 'QR Patrol System',
    description: 'Manage patrols and site visits with our QR code technology.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background/50">
      <div className="container">
        <div className="mx-auto grid max-w-5xl justify-center gap-8 sm:grid-cols-2 md:grid-cols-3">
          {featuresData.map((feature) => (
            <Card key={feature.title} className="text-center transition-transform duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2 text-xl">{feature.title}</CardTitle>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
