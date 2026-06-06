import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UserInputForm } from "@/components/UserInputForm";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push })
}));

describe("UserInputForm", () => {
  beforeEach(() => {
    push.mockClear();
  });

  it("renders accessible planner inputs", () => {
    render(<UserInputForm />);

    expect(screen.getByLabelText(/daily budget/i)).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /^vegetarian$/i })).toBeChecked();
    expect(screen.getByLabelText(/number of people/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time available/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/available ingredients/i)).toBeInTheDocument();
  });

  it("shows validation errors for invalid numeric input", async () => {
    const user = userEvent.setup();
    render(<UserInputForm />);

    await user.clear(screen.getByLabelText(/daily budget/i));
    await user.type(screen.getByLabelText(/daily budget/i), "0");
    await user.click(screen.getByRole("button", { name: /generate cooking plan/i }));

    expect(screen.getByText(/budget greater than 0/i)).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it("navigates to the results page with encoded inputs", async () => {
    const user = userEvent.setup();
    render(<UserInputForm />);

    await user.click(screen.getByRole("button", { name: /generate cooking plan/i }));

    expect(push).toHaveBeenCalledWith(expect.stringContaining("/results/?"));
    expect(push).toHaveBeenCalledWith(expect.stringContaining("diet=vegetarian"));
  });
});
