"use client"
import { HeroUIProvider as Provider } from "@heroui/react"
import React, { PropsWithChildren } from "react"

export const HeroUIProvider = ({ children }: PropsWithChildren) => {
    return (
        <Provider>
            {children}
        </Provider>
    )
}