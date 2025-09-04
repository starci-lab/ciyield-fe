import { use } from "react"
import { DiscloresureContext } from "./DiscloresureProvider"

export const useConnectModalDisclosure = () => {
    const { useConnectModalDisclosure } = use(DiscloresureContext)!
    if (!useConnectModalDisclosure) {
        throw new Error("useConnectModalDisclosure not found")
    }
    return useConnectModalDisclosure
}

export const useDepositModalDisclosure = () => {
    const { useDepositModalDisclosure } = use(DiscloresureContext)!
    return useDepositModalDisclosure
}
