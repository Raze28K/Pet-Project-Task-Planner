import { useState } from "react";
export function CreateNote(){

    const [active,setActive] = useState(true)

    const createDiv =(
        <div className="">
                
        </div>
    )
    return(
        <>
            <button
                onClick={() => setActive(false)}

            >
             Добавить новую заметку....
            </button>

            
        </>
        
    );
}