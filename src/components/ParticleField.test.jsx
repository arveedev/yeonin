import { render, screen } from "@testing-library/react";
import ParticleField from "./ParticleField";

test("renders the requested number of particles", () => {
  render(<ParticleField count={5} />);
  expect(screen.getAllByTestId("particle")).toHaveLength(5);
});

test("particles are not interactive (aria-hidden)", () => {
  render(<ParticleField count={3} />);
  const particles = screen.getAllByTestId("particle");
  particles.forEach((p) => expect(p).toHaveAttribute("aria-hidden", "true"));
});
