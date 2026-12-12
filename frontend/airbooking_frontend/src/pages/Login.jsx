import React, { useState } from 'react'
import { LoginApi } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Login() {
    let redirect=useNavigate()
    const [credential,setcredential] = useState(
        { 
            "username": "", 
            "password": "" 
        }
    )

    async function handleSubmit(event){
        event.preventDefault()
        console.log(credential);

        let response = await LoginApi(credential)

        if(response.status >=200 && response.status <300){
            console.log(response.data);

            let simplejwt = "Bearer "+response.data.bearer
            localStorage.setItem("bearer",simplejwt)
            redirect("/flight-list")
            
        }

        else{
            console.log(response);
            
        }
        
    }

  return (
    <div>
        <form action="" onSubmit={handleSubmit}>

                <div>
                    <label htmlFor="">username</label>
                    <input type="text"
                        onChange={(f) => setcredential({ ...credential, username: f.target.value })}
                        placeholder='enter username' />
                </div>

                <div>
                    <label htmlFor="">password</label>
                    <input type="password"
                        onChange={(f) => setcredential({ ...credential, password: f.target.value })}

                    />
                </div>

                <button type='submit'>login</button>
            </form>
    </div>
  )
}

export default Login