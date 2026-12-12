import React, { useState } from 'react'
import { RegisterApi } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Register() {
    let redirect=useNavigate()
    const [register,setRegister] = useState(
        {
            
            "username": "",
            "email": "",
            "phone": "",
            "password": ""
        }
    )
    async function handleSubmit(event){
        event.preventDefault()
        console.log(register);

        let response=await RegisterApi(register)
        if(response.status >= 200 && response.status <300){
            console.log(response.data);
            redirect("/login")
            
        }
        
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
                <br />

                <div>
                    <label htmlFor="">username</label>
                    <input type="text"
                        onChange={(f) => setRegister({ ...register, username: f.target.value })}
                        placeholder='enter username' />
                </div>
                <br />

                <div>
                    <label htmlFor="">password</label>
                    <input type="password"
                        onChange={(f) => setRegister({ ...register, password: f.target.value })}
                    />

                </div>
                <br />

                <div>

                    <label htmlFor="">email</label>
                    <input type="email"
                        onChange={(f) => setRegister({ ...register, email: f.target.value })}
                    />
                </div>
                <br />

                <div>
                    <label htmlFor="">phone</label>
                    <input type="text"
                        onChange={(f) => setRegister({ ...register, phone: f.target.value })}
                        placeholder='enter phone number' />
                </div>
                <br />

                <button type='submit'>register</button>
            </form>
    </div>




  )
}

export default Register