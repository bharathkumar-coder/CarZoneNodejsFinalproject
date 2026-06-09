import useFetchReviews from "../hooks/useFetchReviews";

function Reviews() {
  const { reviews, loading } =
    useFetchReviews();

  if (loading) {
    return (
      <div className="page">
        <h2>Loading Reviews...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Customer Reviews</h1>

      <div className="review-grid">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="review-card"
          >
            <h3>{review.name}</h3>

            <p>{review.body}</p>

            <small>{review.email}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;