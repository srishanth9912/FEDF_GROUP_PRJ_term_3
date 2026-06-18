export const fetchReviews =
  async () => {
    const response =
      await fetch(
        'https://dummyjson.com/comments'
      );

    if (!response.ok) {
      throw new Error(
        'Failed to fetch reviews'
      );
    }

    const data =
      await response.json();

    return data.comments.slice(
      0,
      6
    );
  };