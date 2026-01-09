import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Records from "../Records";
import { useRecordsStore } from "../../store/useRecordsStore";


beforeEach(() => {
  useRecordsStore.setState({
    records: [],
    isLoading: false,
  });
});

test("renders records table", async () => {
  useRecordsStore.setState({
    records: [
      {
        id: "1",
        title: "Login issue",
        status: "open",
        priority: "high",
        createdAt: "",
      },
    ],
    isLoading: false,
  });

  render(<Records />);

    expect(await screen.findByText("Login issue")).toBeInTheDocument();
    expect(await screen.findByText("Advance")).toBeInTheDocument();

});

test("advance button updates status", async () => {
  const user = userEvent.setup();

  useRecordsStore.setState({
    records: [
      {
        id: "1",
        title: "Test record",
        status: "open",
        priority: "medium",
        createdAt: "",
      },
    ],
    isLoading: false,
  });

  render(<Records />);

  const advanceButton = await screen.findByText("Advance");
    await user.click(advanceButton);


  expect(
    useRecordsStore.getState().records[0].status
  ).toBe("in_progress");
});

test("advance button is disabled when resolved", async () => {
  useRecordsStore.setState({
    records: [
      {
        id: "1",
        title: "Done record",
        status: "resolved",
        priority: "low",
        createdAt: "",
      },
    ],
    isLoading: false,
  });

  render(<Records />);

  const button = await screen.findByText("Resolved");
expect(button).toBeDisabled();

});

