import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  const fetchData = async () => {
    const data = await fetch(
      `https://2024-03-06.currency-api.pages.dev/v1/currencies/${currency}.json`
    );
    const convertedData = await data.json();
    setData(convertedData[currency]);
  };

  useEffect(() => {
    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
