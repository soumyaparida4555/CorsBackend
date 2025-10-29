import react from 'react';
import {createRoot} from 'react-dom/client';
import Data from './src/component/Data';


const App=()=>{
    return(
        <div>
        
         <Data/>  
        </div>
    )
}



const box=createRoot(document.getElementById('box-1'));

box.render(<App/>);