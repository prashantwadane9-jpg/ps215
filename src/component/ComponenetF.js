import { AddressContext,UserContext } from "../App";
import { UserContext } from "../App";
import React, { useContext } from "react";
export const ComponenetF=()=>
{
    const user=useContext(UserContext)
    const address=useContext(AddressContext)
    return(<div>
        <h1>IN ComponenetF values are:</h1>
        <hr></hr>
        {user} and {address}
        <UserContext.Consumer>
            {user=>{
                return(
                    <AddressContext.Consumer>
                        
                        {
                            address=>{
                                return(
                <div>
             user context value {user},address context val{address}
             </div>

     )
          }
         }
           </AddressContext.Consumer>
                )
            }}
        </UserContext.Consumer>
    </div>)
0























































































    
}