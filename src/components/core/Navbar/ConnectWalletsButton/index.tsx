"use client"
import React from "react"
import { AppButton } from "../../../styled"
import { WalletIcon } from "@phosphor-icons/react"
import { useConnectModalDisclosure } from "@/hooks"

export const ConnectButton = () => {
    const { onOpenChange } = useConnectModalDisclosure()
    return (
        <AppButton
            color="primary"
            startContent={<WalletIcon />}
            onPress={onOpenChange}
        >
      Connect
        </AppButton>
    )
}
