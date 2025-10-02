import { useQuery } from "@tanstack/react-query";

type User = {
  name: string;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  twitter_username: string;
  public_repos: number;
  public_gists: number;
};

export const useGetUser = (userName: string) => {
  return useQuery({
    queryKey: ["user", userName],
    queryFn: async () => {
      const users = JSON.parse(localStorage.getItem("user") || "[]") as
        | User[]
        | null;

      const foundUser = users?.find((user) => user.name === userName);

      if (foundUser) {
        return foundUser;
      }

      const response = await fetch(`https://api.github.com/users/${userName}`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const user = await response.json();

      localStorage.setItem(
        "user",
        JSON.stringify([
          ...(users || []),
          {
            name: userName,
            avatar_url: user.avatar_url,
            html_url: user.html_url,
            followers: user.followers,
            following: user.following,
            twitter_username: user.twitter_username,
            public_repos: user.public_repos,
            public_gists: user.public_gists,
          },
        ])
      );
      return response.json();
    },
    enabled: !!userName,
    retry: false,
  });
};
