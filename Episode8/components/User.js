import { useState } from 'react';

export const User = ({name, location, role}) => {

    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(1);

    const handleIncrement = () => {
        setCount(count+1);
        setCount1(count1 +1);
    }
    return (
        <div className="user-card">
            <h1>Count: {count}</h1>
            <h1>Count1: {count1}</h1>
            <button className="filter-btn" onClick={handleIncrement}>Increment Count</button>
            <h1>Name: {name}</h1>
            <h1>Location: {location}</h1>
            <h1>Role: {role }</h1>
        </div>
    )
}