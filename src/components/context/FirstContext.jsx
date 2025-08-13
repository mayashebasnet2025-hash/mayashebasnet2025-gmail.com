import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FirstContext = createContext()

const FirstContextProvider = ({ children }) => {
    const[userRole, setUserRole]=("USER")//ADMIN USER DUITA ROLE
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const navigate = useNavigate()


    const login = () => {
        
        //do login 
        setIsAuthenticated(true)
        navigate("/")
    }

    const logout = () => {
        //do logout 
        setIsAuthenticated(false)
        localStorage.removeItem("authenticated")

    }

    return (
        <FirstContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </FirstContext.Provider>
    )

}

export const useFirst = () => {
    const context = useContext(FirstContext)
    if (!context) throw Error("cannot be used withouut inside the provider")
    return context
}

export default FirstContextProvider
