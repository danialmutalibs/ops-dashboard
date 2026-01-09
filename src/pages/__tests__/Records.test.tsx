import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Records from "../Records";
import { useRecordsStore } from "../../store/useRecordsStore";

test("renders records table", async () => {
  render(<Records />);

  expect(await screen.findByRole("table")).toBeInTheDocument();
  expect(await screen.findAllByRole("row")).toHaveLength(4);
});

test("advance button updates status", async () => {
  const user = userEvent.setup();

  render(<Records />);

  const advanceButtons = await screen.findAllByText("Advance");
  await user.click(advanceButtons[0]);

  expect(
    useRecordsStore.getState().records[0].status
  ).toBe("in_progress");
});

test("advance button is disabled when resolved", async () => {
  render(<Records />);

  const resolvedButton = await screen.findByRole("button", {
    name: "Resolved",
  });

  expect(resolvedButton).toBeDisabled();
});
