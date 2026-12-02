import React, { useMemo, useState } from 'react'

export default function MemoEx() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    // const status = () => {
    //     for(let i=1; i<= 8000000000; i++);
    //     if (count1 %2 === 0)
    //         return "even";
    //     else
    //         return "odd";
    // }

    // const variable  = useMemo(callback_fn, DL)
    const status_memo = useMemo(() => {
        console.log("evaluating status");        
        for(let i=1; i<= 800000000; i++);
        if (count1 %2 === 0)
            return "even";
        else
            return "odd";
    }, [count1]);


  return (
    <div>
        {/* <button className='btn btn-primary m-2'
        onClick={() => setCount1(count1 + 1)}>Increment count1...{count1}</button>
        <span>{status()}</span> */}

            <button className='btn btn-primary m-2'
        onClick={() => setCount1(count1 + 1)}>Increment count1...{count1}</button>
        <span>{status_memo}</span>
        <button className='btn btn-primary m-2'
        onClick={() => setCount2(count2 + 1)}>Increment count2...{count2}</button>
    </div>
  )
}
