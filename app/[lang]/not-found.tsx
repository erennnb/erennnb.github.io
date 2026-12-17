import { NotFoundContent } from "@/components/not-found-content";

// Dil içindeki notFound() çağrıları için (ör. yayınlanmamış yazı).
export default function NotFound() {
  return (
    <main id="main" className="sheet pt-14">
      <NotFoundContent />
    </main>
  );
}
