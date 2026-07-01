import { ChatScreen } from "./src/components/ChatScreen";
import { Providers } from "./src/providers";

export default function App() {
  return (
    <Providers>
      <ChatScreen />
    </Providers>
  );
}
