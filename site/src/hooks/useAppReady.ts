import { createContext, useContext } from 'react'

/** True once the loading screen has finished, so entrance animations play where they can be seen. */
export const AppReadyContext = createContext(false)
export const useAppReady = () => useContext(AppReadyContext)
