import Image from 'next/image';
import { RegistrationForm } from '@/components/registration-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl">
        <Card className="overflow-hidden shadow-2xl md:grid md:grid-cols-2">
          <CardContent className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <div className="space-y-4">
              <h1 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Join the AI Revolution
              </h1>
              <p className="text-muted-foreground">
                Register for our exclusive AI workshop and take the first step towards mastering artificial intelligence. Open to all backgrounds and disciplines!
              </p>
            </div>
            <div className="mt-8">
              <RegistrationForm />
            </div>
          </CardContent>
          <div className="relative hidden aspect-square md:block">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}
