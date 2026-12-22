import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-4 text-4xl font-bold text-forest">Page not found</h1>
      <p className="mt-4 text-stone-600">
        The page you are looking for may have moved.
      </p>
      <div className="mt-7">
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </Container>
  );
}
