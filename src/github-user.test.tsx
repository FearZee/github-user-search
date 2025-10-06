import { fireEvent, screen, waitFor } from "@testing-library/react";
import { delay, http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, expect, test } from "vitest";
import { GithubUser } from "./github-user";
import { renderWithClient } from "./test-utils";

const server = setupServer(
  http.get("https://api.github.com/users/:username", async ({ params }) => {
    const { username } = params;
    if (username === "notfound") {
      return HttpResponse.json({}, { status: 404 });
    }

    await delay();

    return HttpResponse.json({
      login: username,
      name: username,
      avatar_url: "https://example.com/avatar.png",
      html_url: "https://github.com/mock",
      followers: 42,
      following: 10,
      public_repos: 5,
      public_gists: 2,
      bio: "This is my mock bio",
    });
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test("shows user data after typing username", async () => {
  renderWithClient(<GithubUser />);

  fireEvent.change(screen.getByPlaceholderText(/enter a github username/i), {
    target: { value: "mockdev" },
  });

  console.log(screen.debug());
  await waitFor(() => {
    expect(screen.getAllByRole("skeleton")).toHaveLength(5);
  });

  expect(await screen.findByText("mockdev")).toBeInTheDocument();
  expect(screen.getByText(/42 followers/)).toBeInTheDocument();
});

test("shows error message when user not found", async () => {
  renderWithClient(<GithubUser />);

  fireEvent.change(screen.getByPlaceholderText(/enter a github username/i), {
    target: { value: "notfound" },
  });

  await waitFor(
    () => {
      expect(screen.getByText("Error fetching user 😢")).toBeInTheDocument();
    },
    { timeout: 2000 }
  );
});
