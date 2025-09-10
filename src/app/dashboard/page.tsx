import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const successStories = [
    {
      id: "increased-efficiency",
      title: "Increased Efficiency",
      description: "Our clients report a significant increase in operational efficiency. One client noted a 30% reduction in response times, allowing them to serve their clients better.",
    },
    {
      id: "improved-communication",
      title: "Improved Communication",
      description: "With our communication tools, teams are more connected than ever. A security manager shared how instant messaging and alerts have drastically reduced miscommunication.",
    },
    {
      id: "data-driven-decisions",
      title: "Data-Driven Decisions",
      description: "Our analytics features have empowered clients to make strategic decisions. A client mentioned how insights led to optimized resource allocation and cost savings.",
    }
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Welcome to your Dashboard</CardTitle>
          <CardDescription>
            You can navigate to different sections of the application using the sidebar.
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <div className="p-6">
            <CardHeader className="p-0">
                <CardTitle className="text-2xl mb-4">Real-Time Monitoring</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <p className="text-muted-foreground">
                    Stay ahead of potential threats with live tracking and monitoring capabilities, ensuring immediate responses to incidents as they arise.
                </p>
            </CardContent>
        </div>
      </Card>

      <Card>
        <div className="p-6">
            <CardHeader className="p-0">
                <CardTitle className="text-2xl mb-4">Automated Reporting</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <p className="text-muted-foreground">
                    Generate comprehensive reports automatically, saving time and reducing human error while providing valuable insights and quick access to Company Functions including comprehensive reporting
                </p>
            </CardContent>
        </div>
      </Card>

      <div>
        <h2 className="text-3xl font-bold mb-6 text-center">Discover how our solutions have made a difference</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {successStories.map((story) => {
             const imageData = placeholderImages.find(img => img.id === story.id);
             return (
                <Card key={story.id}>
                    {imageData && (
                        <div className="relative h-48 w-full">
                            <Image 
                                src={imageData.imageUrl} 
                                alt={story.title}
                                fill
                                style={{ objectFit: 'cover' }}
                                className="rounded-t-lg" 
                                data-ai-hint={imageData.imageHint}
                            />
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle>{story.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{story.description}</p>
                    </CardContent>
                </Card>
             )
          })}
        </div>
      </div>
    </div>
  );
}
