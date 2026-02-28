import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50 scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I&apos;m currently open to new opportunities. Feel free to reach out if you have a project in mind or just want to connect.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <Button asChild size="lg">
              <a href="mailto:ranjimak.dev@example.com">
                <MailIcon className="mr-2 h-5 w-5" />
                Say Hello
              </a>
            </Button>
            <div className="flex items-center gap-4">
               <Button asChild variant="outline" size="icon" className="rounded-full w-12 h-12">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GithubIcon className="h-6 w-6" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="rounded-full w-12 h-12">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon className="h-6 w-6" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
