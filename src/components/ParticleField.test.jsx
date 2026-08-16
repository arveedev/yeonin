import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ParticleField from "./ParticleField";

test("renders the requested number of particles", () => {
  render(<ParticleField count={5} />);
  expect(screen.getAllByTestId("particle")).toHaveLength(5);
});

test("decorative (non-maple-leaf) particles are not interactive", () => {
  render(<ParticleField count={3} />);
  const particles = screen.getAllByTestId("particle");
  const decorative = particles.filter((p) => p.getAttribute("aria-hidden") === "true");
  expect(decorative.length).toBeGreaterThan(0);
  decorative.forEach((p) => expect(p).not.toHaveAttribute("role", "button"));
});

test("tapping a falling maple leaf reveals the catch-a-leaf quote", async () => {
  const user = userEvent.setup();
  render(<ParticleField count={3} />);
  const mapleLeaf = screen.getByRole("button", { name: /catch a falling maple leaf/i });
  expect(
    screen.queryByText(/if you catch a falling maple leaf, you'll fall in love/i)
  ).not.toBeInTheDocument();
  await user.click(mapleLeaf);
  expect(
    screen.getByText(/if you catch a falling maple leaf, you'll fall in love/i)
  ).toBeInTheDocument();
});
