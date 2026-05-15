import {
  useEffect,
  useState,
} from "react";

import {
  subscribeToAgents,
} from "../services/agentService";


function useAgents() {

  const [agents, setAgents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const unsubscribe =
      subscribeToAgents(
        (data) => {

          setAgents(data);
          setLoading(false);
        }
      );

    return () => unsubscribe();

  }, []);


  return {
    agents,
    loading,
  };
}

export default useAgents;