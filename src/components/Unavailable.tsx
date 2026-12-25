import Container from "./Container";

export default function Unavailable({ title }: { title: string }) {
  return (
    <Container>
      <h1 className="font-sans text-3xl font-bold mb-2">{title}</h1>
      <p className="text-inklight">This page is temporarily unavailable. Check back soon.</p>
    </Container>
  );
}
