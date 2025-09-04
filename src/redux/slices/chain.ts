
import { ChainId, Network } from "@/types"
import { createSlice, PayloadAction } from "@reduxjs/toolkit"


export interface ChainSlice {
    chainId: ChainId
    network: Network
}

const initialState: ChainSlice = {
    chainId: ChainId.Solana,
    network: Network.Mainnet,
}

export const chainSlice = createSlice({
    name: "chain",
    initialState,
    reducers: {
        setChainId: (state, action: PayloadAction<ChainId>) => {
            state.chainId = action.payload
        },
        setNetwork: (state, action: PayloadAction<Network>) => {
            state.network = action.payload
        },
    },
})

export const chainReducer = chainSlice.reducer
export const { setChainId, setNetwork } = chainSlice.actions
