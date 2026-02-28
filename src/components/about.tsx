import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

export function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 md:p-8 rounded-2xl shadow-lg border">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
                <div className="flex-1 space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                    <span className="size-10 rounded-full bg-accent flex items-center justify-center text-primary">
                      <User className="w-6 h-6" />
                    </span>
                    About Me
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-justify">
                    I am a passionate technology enthusiast currently in my final year of B.Tech Information Technology at GEC Palakkad. I love problem-solving and building efficient software solutions. My journey involves exploring new technologies and applying them to real-world scenarios. I&apos;m driven by curiosity and a desire to create impact through code.
                  </p>
                </div>
                <div className="w-full md:w-auto flex flex-row md:flex-col gap-8 border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-8 justify-around md:justify-start shrink-0">
                  <div>
                    <div className="text-4xl font-bold text-primary">3+</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">Years Coding</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary">10+</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">Projects Built</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
