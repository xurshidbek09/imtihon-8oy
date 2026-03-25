const BASE_URL = process.env.NEXT_PUBLIC_API


export const SignIn = (body:{username:string, password:string}) => {
    return fetch(`${BASE_URL}auth/signin`,{
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(body)
    })
}