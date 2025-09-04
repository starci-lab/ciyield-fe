"use client"
import React from "react"
import {
    AppNavbar,
    AppNavbarContent,
    AppNavbarItem,
    AppLink,
} from "../../styled"
import { ConnectButton } from "./ConnectWalletsButton"

export const Navbar = () => {
    return (
        <AppNavbar>
            <AppNavbarContent className="hidden sm:flex gap-4" justify="center">
                <AppNavbarItem>
                    <AppLink color="foreground" href="#">
            Features
                    </AppLink>
                </AppNavbarItem>
                <AppNavbarItem isActive>
                    <AppLink aria-current="page" href="#">
            Customers
                    </AppLink>
                </AppNavbarItem>
                <AppNavbarItem>
                    <AppLink color="foreground" href="#">
            Integrations
                    </AppLink>
                </AppNavbarItem>
            </AppNavbarContent>
            <AppNavbarContent>
                <ConnectButton />
            </AppNavbarContent>
        </AppNavbar>
    )
}
