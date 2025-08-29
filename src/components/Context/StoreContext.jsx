import React, { createContext, useContext } from 'react'
// Create context
const StoreContext = createContext()


// Provider Create
export const StoreProvider = ({ children }) => {
    const myname = "achumxn"

    const age = 23

    return (
        <StoreContext.Provider value={{ myname, age }}>
            {children}
        </StoreContext.Provider>
    )

}


// Create custom Hook
export const useStore = () => {
    return useContext(StoreContext)
}