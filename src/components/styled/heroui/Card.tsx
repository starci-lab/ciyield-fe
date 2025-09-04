import {
    CardProps,
    Card,
    CardBody,
    HTMLHeroUIProps,
    CardHeader,
    CardFooter,
} from "@heroui/react"
import React from "react"

export const AppCard = (props: CardProps) => {
    return <Card {...props} />
}

export const AppCardBody = (props: HTMLHeroUIProps<"div">) => {
    return <CardBody {...props} />
}

export const AppCardFooter = (props: HTMLHeroUIProps<"div">) => {
    return <CardFooter {...props} />
}

export const AppCardHeader = (props: HTMLHeroUIProps<"div">) => {
    return <CardHeader {...props} />
}
