import { ComponentF } from "./ComponenetF";
import { UserContext,AddressContext } from "../App";
import { useContext } from "react";

export const ComponenetE=()=>
{
    const user=useContext(UserContext)
    const address=useContext(AddressContext)
    return(<div>
        <ComponenetF/>
        <h1>IN ComponenetE values are:</h1>
        <hr></hr>
        {user} and {address}
    </div>)
}













































