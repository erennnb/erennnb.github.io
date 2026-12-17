import { notFound } from "next/navigation";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { SelectedWork } from "@/components/selected-work";
import { getDictionary, isLocale } from "@/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main id="main" className="sheet">
      <Hero lang={lang} dict={dict} />
      <About lang={lang} dict={dict} />
      <SelectedWork lang={lang} dict={dict} />
      <Expertise lang={lang} dict={dict} />
      <Journey lang={lang} dict={dict} />
      <Contact lang={lang} dict={dict} />
    </main>
  );
}
