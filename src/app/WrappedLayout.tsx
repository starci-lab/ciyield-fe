

"use client"
import React, { PropsWithChildren, Suspense } from "react"
import { HeroUIProvider, ToastProvider } from "@heroui/react"
import { ReduxProvider } from "@/redux"
import { IconContext } from "@phosphor-icons/react"
import { SWRConfig } from "swr"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { Navbar, Modals } from "@/components"
import { SingletonHooksProvider } from "@/hooks/singleton"

export const ContentLayout = ({ children }: PropsWithChildren) => {
    return (
        <SWRConfig value={{
            provider: () => new Map(),
            revalidateOnFocus: false,
            revalidateOnReconnect: false,
            revalidateIfStale: false,
        }}>
            <HeroUIProvider>
                <NextThemesProvider attribute="class" defaultTheme="dark">
                    <SingletonHooksProvider>
                        <IconContext.Provider
                            value={{
                                size: 20,
                            }}
                        >
                            <Navbar/>
                            {children}
                            <Modals />
                            <ToastProvider />
                        </IconContext.Provider>
                    </SingletonHooksProvider>
                </NextThemesProvider>
            </HeroUIProvider>
        </SWRConfig>
    )
}

export const WrappedLayout = ({ children }: PropsWithChildren) => {
    return (
        <Suspense>
            <ReduxProvider>
                <ContentLayout>
                    {children}
                </ContentLayout>
            </ReduxProvider>
        </Suspense>
    )
}
