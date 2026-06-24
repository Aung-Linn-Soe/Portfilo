import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Works from '@/components/sections/Works';
import Contact from '@/components/sections/Contact';
import { getGitHubRepos } from '@/lib/github';

export default async function LocalePage() {
  const repos = await getGitHubRepos();

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Works initialRepos={repos} />
      <Contact />
    </>
  );
}
