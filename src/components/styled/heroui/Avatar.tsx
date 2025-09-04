import React from "react"
import {
    Avatar,
    AvatarGroup,
    AvatarGroupProps,
    AvatarProps,
} from "@heroui/react"

export const AppAvatar = (props: AvatarProps) => {
    return <Avatar {...props} />
}

export const AppAvatarGroup = (props: AvatarGroupProps) => {
    return <AvatarGroup {...props} />
}
