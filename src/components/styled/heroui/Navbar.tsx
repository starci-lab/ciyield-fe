import React from "react"
import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarProps,
    NavbarItemProps,
    NavbarContentProps,
    NavbarBrandProps,
} from "@heroui/react"

export const AppNavbar = (props: NavbarProps) => {
    return <Navbar {...props} />
}

export const AppNavbarBrand = (props: NavbarBrandProps) => {
    return <NavbarBrand {...props} />
}

export const AppNavbarContent = (props: NavbarContentProps) => {
    return <NavbarContent {...props} />
}

export const AppNavbarItem = (props: NavbarItemProps) => {
    return <NavbarItem {...props} />
}

