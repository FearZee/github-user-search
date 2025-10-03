import { useEffect, useState } from "react";
import { Input } from "./components/ui/input";
import { useGetUser } from "./queries";
import { cn } from "./lib/utils";
import { Skeleton } from "./components/ui/skeleton";

function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => {
      clearTimeout(handler); // cleanup on re-type
    };
  }, [value, delay]);

  return debouncedValue;
}

export const GithubUser = () => {
  const [userName, setUserName] = useState("");

  const debouncedUsername = useDebounce(userName, 1000);

  const { data, isLoading, isError } = useGetUser(debouncedUsername);

  return (
    <div>
      <h1>GitHub User Search</h1>

      <Input
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Enter a GitHub username"
      />

      {/* {isLoading && <p>Loading...</p>} */}
      {isError && <p>Error fetching user 😢</p>}

      {userName === "" && (
        <div className={cn("flex items-start gap-8 mt-8 border-b pb-8 ", {})}>
          <p>Please enter a username</p>
        </div>
      )}

      {isLoading && (
        <div className="flex items-start gap-8 mt-8 border-b pb-8 ">
          <div className="flex flex-col items-start gap-4">
            <Skeleton className="w-20 h-20 rounded-full bg-white/10" />
            <a href="#">
              <svg
                aria-hidden="true"
                focusable="false"
                className="octicon octicon-mark-github"
                viewBox="0 0 24 24"
                width="32"
                height="32"
                fill="currentColor"
                display="inline-block"
                overflow="visible"
                style={{ verticalAlign: "text-bottom" }}
              >
                <path d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.089 3.292 9.387 7.863 10.91.575.101.79-.244.79-.546 0-.273-.014-1.178-.014-2.142-2.889.532-3.636-.704-3.866-1.35-.13-.331-.69-1.352-1.18-1.625-.402-.216-.977-.748-.014-.762.906-.014 1.553.834 1.769 1.179 1.035 1.74 2.688 1.25 3.349.948.1-.747.402-1.25.733-1.538-2.559-.287-5.232-1.279-5.232-5.678 0-1.25.445-2.285 1.178-3.09-.115-.288-.517-1.467.115-3.048 0 0 .963-.302 3.163 1.179.92-.259 1.897-.388 2.875-.388.977 0 1.955.13 2.875.388 2.2-1.495 3.162-1.179 3.162-1.179.633 1.581.23 2.76.115 3.048.733.805 1.179 1.825 1.179 3.09 0 4.413-2.688 5.39-5.247 5.678.417.36.776 1.05.776 2.128 0 1.538-.014 2.774-.014 3.162 0 .302.216.662.79.547C20.709 21.637 24 17.324 24 12.25 24 5.896 18.854.75 12.5.75Z"></path>
              </svg>
            </a>
          </div>
          <div className="text-left w-full">
            <Skeleton className="h-6 w-full bg-white/10" />
            <Skeleton className="h-12 w-full my-4 bg-white/10" />

            <div className="flex items-center gap-2">
              <Skeleton className="h-12 w-full my-4 bg-white/10" />
              <Skeleton className="h-12 w-full my-4 bg-white/10" />
            </div>
          </div>
        </div>
      )}

      {data && userName !== "" && (
        <div
          className={cn("flex items-start gap-8 mt-8 border-b pb-8 ", {
            "animate-pulse": isLoading,
          })}
        >
          <div className="flex flex-col items-start gap-4">
            <img
              src={data?.avatar_url}
              alt={data?.name}
              className="w-20 h-20 rounded-full"
            />
            <a href={data?.html_url}>
              <svg
                aria-hidden="true"
                focusable="false"
                className="octicon octicon-mark-github"
                viewBox="0 0 24 24"
                width="32"
                height="32"
                fill="currentColor"
                display="inline-block"
                overflow="visible"
                style={{ verticalAlign: "text-bottom" }}
              >
                <path d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.089 3.292 9.387 7.863 10.91.575.101.79-.244.79-.546 0-.273-.014-1.178-.014-2.142-2.889.532-3.636-.704-3.866-1.35-.13-.331-.69-1.352-1.18-1.625-.402-.216-.977-.748-.014-.762.906-.014 1.553.834 1.769 1.179 1.035 1.74 2.688 1.25 3.349.948.1-.747.402-1.25.733-1.538-2.559-.287-5.232-1.279-5.232-5.678 0-1.25.445-2.285 1.178-3.09-.115-.288-.517-1.467.115-3.048 0 0 .963-.302 3.163 1.179.92-.259 1.897-.388 2.875-.388.977 0 1.955.13 2.875.388 2.2-1.495 3.162-1.179 3.162-1.179.633 1.581.23 2.76.115 3.048.733.805 1.179 1.825 1.179 3.09 0 4.413-2.688 5.39-5.247 5.678.417.36.776 1.05.776 2.128 0 1.538-.014 2.774-.014 3.162 0 .302.216.662.79.547C20.709 21.637 24 17.324 24 12.25 24 5.896 18.854.75 12.5.75Z"></path>
              </svg>
            </a>
          </div>
          <div className="text-left">
            <h2 className="text-2xl font-bold">{data?.name}</h2>
            <p className="text-md text-white/60">{data?.bio}</p>

            <div className="flex items-center gap-2 p-3 bg-white/10 rounded-md justify-center my-4">
              <p className="text-md  text-center">
                {data?.followers} followers
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 p-3 bg-white/10 rounded-md justify-center my-4">
                <p className="text-md  text-center">
                  {data?.public_repos} public repositories
                </p>
              </div>
              <div className="flex items-center gap-2 p-3 bg-white/10 rounded-md justify-center my-4">
                <p className="text-md  text-center">
                  {data?.public_gists} public gists
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
