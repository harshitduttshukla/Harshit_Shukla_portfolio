import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Companies } from "@/components/sections/Companies";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import { Certifications } from "@/components/sections/Certifications";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { CtaBand } from "@/components/pages/PageParts";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/content/homeFaqs";
import { faqSchema } from "@/lib/seo";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Companies />
      <Skills />
      <WorkWithMe />
      <Certifications />
      <HomeFaq />
      <CtaBand
        title="Have a project in mind?"
        text="Tell me what you're building. I reply within one working day with next steps."
      />
      <Footer />
      <JsonLd data={[faqSchema(homeFaqs)]} />
    </main>
  );
}
