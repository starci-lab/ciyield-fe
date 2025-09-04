import React from "react"
import { DarkMode, PlatformId, platformToChainIds } from "@/types"
import {
    AppAvatar,
    AppAvatarGroup,
    AppButton,
    AppCard,
    AppCardBody,
    AppCardHeader,
} from "../../../styled"
import { chainMap } from "@/modules/blockchain"
import { useTheme } from "next-themes"

export interface ConnectSectionsProps {
  platformId: PlatformId;
  onPress: (platformId: PlatformId) => void;
  isConnected: boolean;
  accountAddress?: string;
  onDisconnect: () => void;
}

export const ConnectSections = ({
    platformId,
    onPress,
    isConnected,
    accountAddress,
    onDisconnect,
}: ConnectSectionsProps) => {
    const chainIds = platformToChainIds[platformId]
    const chains = chainIds.map((chainId) => chainMap[chainId]!)
    const { theme } = useTheme()
    return (
        <AppCard>
            <AppCardHeader>Connect</AppCardHeader>
            <AppButton onPress={() => onPress(platformId)}>
                {isConnected ? accountAddress : "Connect"}
            </AppButton>
            <AppButton onPress={onDisconnect}>Disconnect</AppButton>
            <AppCardBody>
                <AppAvatarGroup>
                    {chains.map((chain) => (
                        <AppAvatar
                            classNames={{
                                img: "w-8 h-8",
                            }}
                            isBordered
                            key={chain.id}
                            src={chain.logo[theme as DarkMode]}
                        />
                    ))}
                </AppAvatarGroup>
            </AppCardBody>
        </AppCard>
    )
}
