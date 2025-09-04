import {
    Modal,
    ModalProps,
    ModalContentProps,
    ModalHeaderProps,
    ModalBodyProps,
    ModalContent,
    ModalHeader,
    ModalBody,
    cn,
    ModalFooter,
    ModalFooterProps
} from "@heroui/react"
import React from "react"

export const AppModal = (props: ModalProps) => {
    return <Modal {...props} />
}

export const AppModalContent = (props: ModalContentProps) => {
    return <ModalContent {...props} />
}

export const AppModalHeader = (props: ModalHeaderProps) => {
    return <ModalHeader className={cn("justify-center", props.className)} {...props} />
}

export const AppModalBody = (props: ModalBodyProps) => {
    return <ModalBody className={cn("gap-0 p-4", props.className)} {...props} />
}

export const AppModalFooter = (props: ModalFooterProps) => {
    return <ModalFooter className={cn("p-4 justify-center", props.className)} {...props} />
}
