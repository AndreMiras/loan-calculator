import React from "react";
import { render, screen } from "@testing-library/react";
import packageInfo from "../package.json";
import App from "./App";

/*
 * Mocks the Pie chart so it doesn't fail while testing:
 * https://github.com/reactchartjs/react-chartjs-2/issues/155
 */
jest.mock("react-chartjs-2", () => ({
  Doughnut: () => null,
}));

jest.mock("react-router-dom", () => ({
  useLocation: () => () => null,
}));

test("renders home link", () => {
  render(<App />);
  const elements = screen.getAllByText("Loan Calculator");
  expect(elements.length).toBeGreaterThanOrEqual(1);
});

test("shows the package version in the footer", () => {
  render(<App />);
  expect(screen.getByRole("contentinfo")).toHaveTextContent(
    `Version ${packageInfo.version}`
  );
});
