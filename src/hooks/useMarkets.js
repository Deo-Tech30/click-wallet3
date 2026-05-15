import {
  useEffect,
  useState,
} from "react";

import {
  subscribeToMarkets,
} from "../services/marketService";


function useMarkets() {

  const [markets, setMarkets] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const unsubscribe =
      subscribeToMarkets(
        (data) => {

          setMarkets(data);
          setLoading(false);
        }
      );

    return () => unsubscribe();

  }, []);


  return {
    markets,
    loading,
  };
}

export default useMarkets;