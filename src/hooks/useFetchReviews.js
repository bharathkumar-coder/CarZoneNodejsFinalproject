import { useState, useEffect } from "react";

function useFetchReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://jsonplaceholder.typicode.com/comments?_limit=6"
    )
      .then((response) => response.json())
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return { reviews, loading };
}

export default useFetchReviews;