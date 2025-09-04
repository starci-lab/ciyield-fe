
export enum ChainId {
    Aptos = "aptos",
    Solana = "solana",
    Sui = "sui",
    Base = "base",
}

export enum PlatformId {
    Aptos = "aptos",
    Solana = "solana",
    Sui = "sui",
    Evm = "evm",
}

export enum Network {
    Mainnet = "mainnet",
    Testnet = "testnet",
}

export enum TokenId {
    Native = "native",
}

export const chainIdToPlatformId: Record<ChainId, PlatformId> = {
    [ChainId.Aptos]: PlatformId.Aptos,
    [ChainId.Solana]: PlatformId.Solana,
    [ChainId.Sui]: PlatformId.Sui,
    [ChainId.Base]: PlatformId.Evm,
}

export const platformToChainIds: Record<PlatformId, Array<ChainId>> = Object.entries(chainIdToPlatformId).reduce(
    (acc, [chainId, platformId]) => {
        if (!acc[platformId]) {
            acc[platformId] = []
        }
        acc[platformId].push(chainId as ChainId)
        return acc
    },
    {} as Record<PlatformId, Array<ChainId>>
)