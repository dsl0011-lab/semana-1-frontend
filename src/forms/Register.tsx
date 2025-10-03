import { useEffect, useState } from "react"
import type { User } from "../App";

type Props = {
    setUser: React.Dispatch<React.SetStateAction<User | null>>
    setIsFlipped: React.Dispatch<React.SetStateAction<boolean>>
    setError: React.Dispatch<React.SetStateAction<string | null>>
    error: string | null;
}

const Register = ({ setUser, setIsFlipped, error, setError }: Props) => {

    interface form {
        realname: string;
        email: string;
        username: string;
        gender: string;
        password: string;
    }

    const URL = "http://127.0.0.1:8000/api/auth/register/"
    const [ formData, setFormData ] = useState<form>({
        realname: "",
        email: "",
        username: "",
        gender: "",
        password: ""
    })

    const saveForm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(e.currentTarget.password.value !== e.currentTarget.password2.value){
            alert("Las contraseñas no coinciden")
            return
        }else if(e.currentTarget.gender.value === ""){
            alert("Selecciona un género")
            return
        }
        setFormData({
            realname: e.currentTarget.realname.value.trim(),
            email: e.currentTarget.email.value.trim(),
            username: e.currentTarget.username.value.trim(),
            gender: e.currentTarget.gender.value.trim(),
            password: e.currentTarget.password.value.trim()
        })
    }

    useEffect(() => {
        if(formData.email !== "" && formData.password !== "" && formData.realname !== "" && formData.username !== ""){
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
                    if(data.usuario !== undefined) setUser({username: data.usuario, genero: data.genero, token: ""})    
                }catch(err){
                    console.log(err)
                }
            }
            sendData();
        }
        //desactivado el eslint por el warning de dependencia de setUser
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[formData])

    return(
        <article className="absolute inset-0 flex flex-col justify-center items-center p-8
        [backface-visibility:hidden] rotate-y-180"
        >
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8 dark:bg-gray-800 dark:border-gray-700 flex flex-col">
                <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                    Registro
                </h1>
                {error && <p className="text-white w-fit h-fit">{error}</p>}
                <form className="space-y-4 md:space-y-6 grid sm:grid-cols-2 grid-cols-1 gap-6" onSubmit={(e) => saveForm(e)}>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa nombre y apellidos</label>
                        <input type="text" name="realname" id="realname" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Nombre Completo" required />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu email</label>
                        <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="nombre@compañia.com" required />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu nombre de usuario</label>
                        <input type="text" name="username" id="username" placeholder="Nombre de usuario" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Selecciona tu género</label>
                        <select name="gender" id="gender" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required>
                            <option value="">Selecciona tu género</option>
                            <option value="male">Masculino</option>
                            <option value="female">Femenino</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu contraseña</label>
                        <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ingresa tu contraseña nuevamente</label>
                        <input type="password" name="password2" id="password2" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                    </div>
                    <button type="submit" className="w-full h-fit p-2 rounded-2xl text-white bg-gray-900 hover:bg-slate-800 text-center">Registrate</button>
                    <a href="#" className="text-sm w-full text-center font-medium text-primary-600 hover:underline text-white dark:text-primary-500 ml-2" onClick={() => setIsFlipped(false)}>¿Ya tienes cuenta?</a>
                </form>
            </div>
        </article>
    )
}

export default Register