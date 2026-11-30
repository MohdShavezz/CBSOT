import { Children, createContext, useContext, useState } from "react";


export const UserContext = createContext('UserContext')

const UserProvider = ({ children }) => {

    const [username, setUsername] = useState(JSON.parse(localStorage.getItem('username')) || null)

    function userLogin(userData) {
        const { username, password } = userData;
        // User 1234 
        if (username == '' || password == '') {
            alert('enter creds')
            return false
        }
        if (username == 'User' && password == '1234') {
            // login
            setUsername(username)
            localStorage.setItem('username',JSON.stringify(username))
            return true

        } else {
            //wrong cred 
            alert('invalid creds')
            return false
        }
    }

    function logoutUser(){
        setUsername(null)
        localStorage.removeItem('username')
        localStorage.removeItem('products')
    }

    return <UserContext.Provider value={{ username, userLogin ,logoutUser}}>
        {children}
    </UserContext.Provider>
}
export default UserProvider

export const useUserData = () => useContext(UserContext)
