"use client"
import React, { PropsWithChildren } from "react"
import { createContext } from "react"
import { DiscloresureContextType, useHooks } from "./useHooks"

export const DiscloresureContext = createContext<DiscloresureContextType | null>(null)

export const DiscloresureProvider = ({ children }: PropsWithChildren) => {
    const hooks = useHooks()
    return (
        <DiscloresureContext.Provider value={hooks}>
            {children}
        </DiscloresureContext.Provider>
    )
}
