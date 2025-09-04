"use client "
import React from "react"
import {
    AppModal,
    AppModalContent,
    AppModalHeader,
    AppModalBody,
    AppButton,
    AppImage,
    AppInput,
    AppModalFooter,
    AppLink,
} from "../../styled"
import { useConnectModalDisclosure } from "@/hooks"
import { Divider, Spacer } from "@heroui/react"

export const ConnectModal = () => {
    const { isOpen, onOpenChange } = useConnectModalDisclosure()
    return (
        <AppModal isOpen={isOpen} onOpenChange={onOpenChange}>
            <AppModalContent>
                <AppModalHeader>Sign In</AppModalHeader>
                <AppModalBody>
                    <AppButton
                        variant="flat"
                        color="primary"
                        startContent={
                            <AppImage
                                removeWrapper
                                className="w-5 h-5"
                                src="/icons/google.svg"
                            />
                        }
                    >
            Continue with Google
                    </AppButton>
                    <Spacer y={4}/>
                    <div className="flex items-center gap-1">
                        <Divider className="flex-1"/>
                        <div className="text-xs text-foreground-500">OR</div>
                        <Divider className="flex-1"/>
                    </div>
                    <Spacer y={4}/>
                    <div className="flex">
                        <AppInput placeholder="Email" radius="none" classNames={{
                            inputWrapper: "!rounded-l-medium",
                        }}/>
                        <AppButton variant="flat" className="rounded-l-none">Continue</AppButton>
                    </div>
                </AppModalBody>
                <AppModalFooter>
                    <div className="flex items-center gap-1">
                        <AppLink as={"button"} className="text-xs text-foreground-500" color="foreground">Terms</AppLink>
                        <div className="text-foreground-500 text-xs">•</div>
                        <AppLink as={"button"} className="text-xs text-foreground-500" color="foreground">Privacy</AppLink>
                    </div>
                </AppModalFooter>
            </AppModalContent>
        </AppModal>
    )
}
