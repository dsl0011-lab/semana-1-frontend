import { useEffect, useState } from "react";
import type { User } from "../App";
type Props = {
    setUser: React.Dispatch<React.SetStateAction<User | null>>
    setIsFlipped: React.Dispatch<React.SetStateAction<boolean>>
    setError: React.Dispatch<React.SetStateAction<string | null>>
    error: string | null;
}

const Login = ({ setUser, setIsFlipped, error, setError }: Props) => {
    interface form {
        email: string;
        password: string;
    }

    const URL = "http://127.0.0.1:8000/api/auth/login/"

    const [ formData, setFormData ] = useState<form>({
        email: "",
        password: ""
    })

    const saveForm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormData({
            email: e.currentTarget.emailLogin.value.trim(),
            password: e.currentTarget.passwordLogin.value
        })
    }

    useEffect(() => {
        if(formData.email !== "" && formData.password !== ""){
            const sendData = async () =>{
                try{
                    const respuesta = await fetch(URL, {
                        method: "POST",
                        headers: {"Content-Type": "application/json"}, 
                        body: JSON.stringify(formData)
                    })
                    if(!respuesta.ok){ {
                            const errorData = await respuesta.json()
                            setError(errorData.error || errorData.message)
                    }}
                    const data = await respuesta.json()
                    console.log(data)
                    if(data.username !== undefined) setUser({username: data.username, genero: data.gender, token: ""})    
                }catch(err){
                    console.log(err)
                }
            }
            sendData();
            console.log(formData)
        }
        //desactivado el eslint por el warning de dependencia de setUser
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[formData])

    return(
        <article className="absolute inset-0 flex flex-col justify-center items-center p-8
        [backface-visibility:hidden]"
        >
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto lg:py-0">
                <div className="w-full h-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Inicio de sesión
                        </h1>
                        {error && <p className="text-white w-fit h-fit">{error}</p>}
                        <form className="space-y-4 md:space-y-6" onSubmit={(e) => saveForm(e)}>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu email</label>
                                <input type="email" name="email" id="emailLogin" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="nombre@compañia.com" required />
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu contraseña</label>
                                <input type="password" name="password" id="passwordLogin" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-start">
                                    <div className="flex items-center h-5">
                                        <input id="remember" aria-describedby="remember" type="checkbox" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"/>
                                    </div>
                                    <div className="ml-3 text-sm">
                                        <label htmlFor="remember" className="text-white dark:text-gray-300">Recuerdame</label>
                                    </div>
                                </div>
                                <a href="#" className="text-sm font-medium text-white hover:underline ml-2">¿Olvidaste tu contraseña?</a>
                            </div>
                            <div className="w-full flex justify-center flex-col items-center gap-4">
                                <button type="submit" className="w-6/12 h-fit p-1 rounded-2xl text-white bg-gray-900 hover:bg-slate-800 text-center">Entra</button>
                                <p className="font-light text-white">
                                    ¿no tienes cuenta aún? <a href="#" className="font-medium text-primary-600 hover:underline text-white ml-1" onClick={() => setIsFlipped(true)}>Regístrate</a>
                                </p>
                            </div>
                            </form>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default Login