import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { loginApi, logoutApi, registerApi } from "../api/auth.api"


export function useAuth() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)



    const login = async (email: string, password: string) => {
        setLoading(true)
        setError(null)


        try {
            const data = await loginApi(email, password)
            localStorage.setItem("access_token", data.access_token)
            localStorage.setItem("refresh_token", data.refresh_token)
            localStorage.setItem("user_type",data.user_type)

           if(data.user_type=="employee"){
            navigate("/employee")
           }
           else{
            navigate("/home")
           }
        
        
        } 
        
        
        catch (err: any) {
            const message = err.response?.data?.detail ?? "Invalid Credentials"
            setError(message)
        } finally {
            setLoading(false)
        }

    }


    const logout = async () => {
        const refresh_token = localStorage.getItem("refresh_token")
        if (refresh_token) {
            try {
                await logoutApi(refresh_token)

            } catch {

            }
        }

        localStorage.removeItem("access_token")

        localStorage.removeItem("refresh_token")
        navigate("/")

    }
   


const register = async (
    email: string,
    password: string,
    full_name: string,
    phone?: string
) => {
    setLoading(true)
    setError(null)


    try {
        await registerApi(
            email,
            password,
            full_name,
            phone
        )

        navigate("/")


    }  catch (err:any) {

        const message = err.response?.data?.detail 

        if (Array.isArray(message)){
             setError(message[0].msg)


        }
        else
        {
            setError(message ?? "Registration Failed")
        }
       
    }

    finally { setLoading(false) }

}

return {
    login,
    logout,
    register,
    loading,
    error
}

}


