import { useEffect, useState } from "react"

let URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"
function useCurrencyInfo(currency){
    const [data, setData] = useState({})

    useEffect(() => {
       fetch(`${URL}/${currency}.json`)
        .then((res) => res.json())
        .then((res) => setData(res[currency]))
    }, [currency])
    console.log(data);
    return data
}

export default useCurrencyInfo;
