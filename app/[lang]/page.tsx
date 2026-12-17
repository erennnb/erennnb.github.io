import { notFound } from "next/navigation";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";
import { getDictionary, isLocale } from "@/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main id="main" className="sheet pb-40">
      <Hero lang={lang} dict={dict} />
      <SelectedWork lang={lang} dict={dict} />
      <About lang={lang} dict={dict} />
    </main>
  );
}
