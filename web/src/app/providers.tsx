"use client";

import { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider, createConfig, http } from "wagmi";
import { injected, coinbaseWallet } from "wagmi/connectors";
import { monad, monadTestnet } from "wagmi/chains";

const wagmiConfig = createConfig({
	chains: [monadTestnet, monad],
	connectors: [
		injected(),
		coinbaseWallet({
			appName: "Relay",
		}),
	],
	transports: {
		[monadTestnet.id]: http(),
		[monad.id]: http(),
	},
	ssr: true,
});

export function Providers({ children }: { children: ReactNode }) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						staleTime: 60 * 1000,
						refetchOnWindowFocus: false,
					},
				},
			}),
	);

	return (
		<WagmiProvider config={wagmiConfig}>
			<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
		</WagmiProvider>
	);
}
