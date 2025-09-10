import Image from 'next/image';

export function EfficiencyHighlight() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 text-center">
       <div className="rounded-lg overflow-hidden shadow-md">
        <Image
          src="/Security%20Officers.png"
          alt="Security officers interacting with clients"
          width={1200}
          height={700}
          className="w-full h-auto object-cover"
          priority
        />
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
