import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

// p5 needs a real canvas, which jsdom doesn't provide.
jest.mock("react-p5-wrapper", () => ({ ReactP5Wrapper: () => null }));

test("renders the main sections", () => {
  const { getByText } = render(<App />);
  expect(getByText("Mohammed Ali")).toBeInTheDocument();
  expect(getByText("/ about me")).toBeInTheDocument();
  expect(getByText("/ experience")).toBeInTheDocument();
  expect(getByText("/ pet projects")).toBeInTheDocument();
});
