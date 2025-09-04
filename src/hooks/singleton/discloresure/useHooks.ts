import { useDisclosure } from "@heroui/react"

export type UseDisclosureType = ReturnType<typeof useDisclosure>
export type DiscloresureContextType = {
    useConnectModalDisclosure: UseDisclosureType
    useDepositModalDisclosure: UseDisclosureType
}
export const useHooks = (): DiscloresureContextType => {
    // connect modal disclosure
    const useConnectModalDisclosure = useDisclosure()
    // deposit modal disclosure
    const useDepositModalDisclosure = useDisclosure()
    return {
        useConnectModalDisclosure,
        useDepositModalDisclosure,
    }
}