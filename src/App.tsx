import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import { GithubUser } from "./github-user";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GithubUser />
    </QueryClientProvider>
  );
}

export default App;
