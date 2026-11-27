import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const jokes = () => {
    const [jokes, setjokes] = useState([]);
    const [error, seterror] = useState("");
    async function fetchJokes() {
        try {
            const response = await axios.get('/api/jokes');
            setjokes(response.data);
        } catch (err) {
            seterror(err);
            setjokes([])
        }
    }
    useEffect(() => {
        fetchJokes();
    }, [])
    return (
        <>
          <div>
            {jokes.map((joke)=>{
                return <div>
                    <h1>{joke.setup}</h1>
                    <h2>{joke.punchline}</h2>
                </div>
            })}
          </div>
        </>
    )
}

export default jokes