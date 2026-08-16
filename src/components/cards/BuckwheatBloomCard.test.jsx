import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BuckwheatBloomCard from "./BuckwheatBloomCard";

test("quote is hidden until the field is tapped", async () => {
  const user = userEvent.setup();
  render(<BuckwheatBloomCard content={{ quote: "a quote" }} />);
  expect(screen.queryByText("a quote")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /tap to bloom/i }));
  expect(screen.getByText("a quote")).toBeInTheDocument();
});
