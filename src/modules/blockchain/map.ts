import { ChainId, DarkMode } from "@/types"

export interface ChainData {
    id: ChainId
    name: string
    logo: Record<DarkMode, string>
}
export const chainMap: Partial<Record<ChainId, ChainData>> = {
    [ChainId.Solana]: {
        name: "Solana",
        id: ChainId.Solana,
        logo: {
            [DarkMode.Light]: "/icons/chains/solana.png",
            [DarkMode.Dark]: "/icons/chains/solana.png",
        },
    },
}