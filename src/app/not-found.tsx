import Container from "@/components/Container";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container>
    <div className="py-16 text-center">
      <p className="font-sans text-xs text-inklight mb-3">error 404</p>
      <h1 className="text-2xl font-bold mb-3">Nothing here.</h1>
      <p className="text-inklight mb-6">
        Either this page moved, got deleted, or never existed.
      </p>
      <Link href="/" className="font-sans text-sm text-accent hover:underline">
        back to home
      </Link>
    </div>
    </Container>
  );
}
