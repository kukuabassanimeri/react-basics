import { useState, createContext, useContext } from "react";

const UserContext = createContext();
function Component1(){
    const [user, setUser] = useState("Cici");

    return (
        <UserContext.Provider value={user}>
            <h1>{`Hello ${user}!`}</h1>
            <Component2 />
        </UserContext.Provider>
    );
};

function Component2() {
    return (
         <>
            <h2>Component 2</h2>
            < Component3 />
        </>
    )
}
function Component3(){
    const user = useContext(UserContext);

    return (
        <>
            <h4>Component 3</h4>
            <p>{`Hello ${user} again!`}</p>
        </>
    );
};

export {Component1, Component2, Component3};