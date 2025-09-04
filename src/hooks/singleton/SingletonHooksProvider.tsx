import React, { PropsWithChildren } from "react"
import { DiscloresureProvider } from "./discloresure"

export const SingletonHooksProvider = ({ children }: PropsWithChildren) => {
    return (
        <DiscloresureProvider>
            {children}
        </DiscloresureProvider>
    )
}