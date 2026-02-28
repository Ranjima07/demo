'use server';
/**
 * @fileOverview A Genkit flow to generate practical application scenarios for a given skill.
 *
 * - generateSkillApplication - A function that generates a scenario where Ranjima K. applied a specific skill.
 * - GenerateSkillApplicationInput - The input type for the generateSkillApplication function.
 * - GenerateSkillApplicationOutput - The return type for the generateSkillApplication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateSkillApplicationInputSchema = z.object({
  skill: z.string().describe('The skill for which to generate a practical application scenario.')
});
export type GenerateSkillApplicationInput = z.infer<typeof GenerateSkillApplicationInputSchema>;

// Output Schema
const GenerateSkillApplicationOutputSchema = z.object({
  scenario: z.string().describe('A concise, AI-generated example or scenario of how Ranjima K. applied the skill.')
});
export type GenerateSkillApplicationOutput = z.infer<typeof GenerateSkillApplicationOutputSchema>;

// Exported wrapper function
export async function generateSkillApplication(input: GenerateSkillApplicationInput): Promise<GenerateSkillApplicationOutput> {
  return generateSkillApplicationFlow(input);
}

// Genkit Prompt Definition
const prompt = ai.definePrompt({
  name: 'generateSkillApplicationPrompt',
  input: {schema: GenerateSkillApplicationInputSchema},
  output: {schema: GenerateSkillApplicationOutputSchema},
  prompt: `You are an AI assistant tasked with generating concrete, practical scenarios where a final-year B.Tech IT student named Ranjima K., from GEC Palakkad, applied a specific skill in a project or problem-solving context.

Ranjima K. is a passionate technology enthusiast who loves problem-solving and building efficient software solutions. She explores new technologies and applies them to real-world scenarios, driven by curiosity and a desire to create impact through code. She is an aspiring software engineer.

Generate a concise and realistic scenario (2-3 sentences) detailing how Ranjima K. applied the skill named "{{skill}}" in a project or solved a problem. The scenario should highlight practical application and depth of proficiency.

For example, if the skill is "React", a scenario could be:
"Ranjima developed a dynamic user interface for a real-time chat application using React, implementing state management with Redux to handle complex data flows and ensuring a responsive design across various devices."

Now, generate a scenario for the following skill:
Skill: {{{skill}}}`
});

// Genkit Flow Definition
const generateSkillApplicationFlow = ai.defineFlow(
  {
    name: 'generateSkillApplicationFlow',
    inputSchema: GenerateSkillApplicationInputSchema,
    outputSchema: GenerateSkillApplicationOutputSchema
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
