import React from "react"
import { ConnectSections } from "../ConnectSection"
import { PlatformId } from "@/types"
export const SolanaConnectSection = () => {
    return (
        <ConnectSections
            platformId={PlatformId.Solana}
            onPress={() => {}}
            isConnected={false}
            accountAddress={undefined}
            onDisconnect={() => {}}
        />
    )
}