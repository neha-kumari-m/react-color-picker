import { useState } from 'react';
import './Color.css';

const Color = () => {

    const [color,setColor] = useState('#FFFFFF');

    return ( 
        <div>
            <div className='color'> 
                <input 
                type="color" 
                value={color}
                onChange={event => setColor(event.target.value)}/>
            </div>
            <div className="box" style={{backgroundColor:color}}>
                <p>You have selected (<b>{color}</b>) color. </p>
            </div>
        </div>
     );
}
 
export default Color;