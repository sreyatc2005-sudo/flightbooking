import axios from "axios";

export function RegisterApi(payload){
    let headers={
        "Content-Type":"application/json"
    }
    return axios.post("http://127.0.0.1:8000/air/register/",payload,{headers})
}

export function LoginApi(payload){
    let headers={
        "Content-Type":"application/json"
    }
    return axios.post("http://127.0.0.1:8000/air/token/",payload,{headers})
}

export function FlightCreateApi(payload){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Content-Type":"application/json",
        "Authorization":bearer
    }
    return axios.post("http://127.0.0.1:8000/air/flights/search/",payload,{headers})
}

export function FlightListApi(){
    let bearer=localStorage.getItem("bearer")
    let headers={
        "Accept":"application/json",
        "Authorization":bearer  
    }
    return axios.get("http://127.0.0.1:8000/air/flights/search/",{headers})
}

export function FlightDeleteApi(id){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Accept":"application/json",
        "Authorization":bearer
    }
    return axios.get(`http://127.0.0.1:8000/air/flights/search/${id}/`,{headers})
}

export function FlightDetailApi(id){
    let bearer=localStorage.getItem("bearer")
    let headers={
        "Accept":"application/json",
        "Authorization":bearer  
    }
    return axios.get(`http://127.0.0.1:8000/air/flights/detail/${id}/`,{headers})
}

export function FlightUpdateApi(id,payload){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Content-Type":"application/json",
        "Authorization":bearer
    }
    return axios.post(`http://127.0.0.1:8000/air/flights/${id}/`,payload,{headers})
}


// BOOKING

export function BookingCreateApi(payload){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Content-Type":"application/json",
        "Authorization":bearer
    }
    return axios.post("http://127.0.0.1:8000/air/booking/",payload,{headers})
}


export function BookingListApi(payload){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Content-Type":"application/json",
        "Authorization":bearer
    }
    return axios.get("http://127.0.0.1:8000/air/booking/",payload,{headers})
}

export function BookingDeleteApi(id){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Accept":"application/json",
        "Authorization":bearer
    }
    return axios.get(`http://127.0.0.1:8000/air/booking/${id}/`,{headers})
}

export function BookingDetailApi(id){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Accept":"application/json",
        "Authorization":bearer
    }
    return axios.get(`http://127.0.0.1:8000/air/booking/detail/${id}/`,{headers})
}

export function BookingUpdateApi(id,payload){
    let bearer = localStorage.getItem('bearer')
    let headers={
        "Content-Type":"application/json",
        "Authorization":bearer
    }
    return axios.post(`http://127.0.0.1:8000/air/booking/${id}/`,payload,{headers})
}


