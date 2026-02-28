'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { skills } from '@/lib/data';
import { SkillInsightDialog } from './skill-insight-dialog';
import { ArrowRight } from 'lucide-react';

export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50 scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Key Skills</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Expertise in various domains of software development, honed through academic projects and self-learning.
            </p>
          </div>
        </div>
        <Dialog>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-12">
            {skills.map((skill) => (
              <DialogTrigger key={skill.name} asChild onClick={() => setSelectedSkill(skill.name)}>
                <Card className="group cursor-pointer hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1 rounded-2xl">
                  <CardHeader className="flex-row items-center gap-4 pb-2">
                    <div className="p-2 bg-accent rounded-lg text-primary group-hover:scale-110 transition-transform">
                      <skill.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-base">{skill.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
                     <p className="text-xs text-primary font-semibold mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      See application <ArrowRight className="w-3 h-3"/>
                    </p>
                  </CardContent>
                </Card>
              </DialogTrigger>
            ))}
          </div>
          <DialogContent className="sm:max-w-[480px]">
            {selectedSkill && <SkillInsightDialog skillName={selectedSkill} />}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
