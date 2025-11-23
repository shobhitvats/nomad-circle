
'use client';

import { useState } from 'react';

interface Review {
  author: string;
  rating: number;
  comment: string;
}

const sampleReviews: Review[] = [
  {
    author: 'Alex',
    rating: 5,
    comment: 'Amazing experience! The views were breathtaking.'
  },
  {
    author: 'Maria',
    rating: 4,
    comment: 'Great place to visit, but a bit crowded.'
  }
];

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviews([...reviews, { ...newReview, author: 'You' }]); // In a real app, you'd get the author from the logged-in user
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className="mt-12 w-full max-w-4xl">
      <h2 className="text-3xl font-bold text-cyan-400">Reviews</h2>
      <div className="mt-6 space-y-4">
        {reviews.map((review, index) => (
          <div key={index} className="rounded-lg bg-gray-900 p-4">
            <div className="flex items-center">
              <p className="font-bold text-pink-500">{review.author}</p>
              <div className="ml-4 flex">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 fill-current text-yellow-500" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                ))}
              </div>
            </div>
            <p className="mt-2 text-gray-300">{review.comment}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleReviewSubmit} className="mt-6">
        <h3 className="text-xl font-bold text-cyan-400">Leave a Review</h3>
        <div className="mt-4">
          <label className="block text-gray-300">Rating</label>
          <select
            value={newReview.rating}
            onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
            className="w-full rounded-md bg-gray-800 p-2 text-white"
          >
            <option>5</option>
            <option>4</option>
            <option>3</option>
            <option>2</option>
            <option>1</option>
          </select>
        </div>
        <div className="mt-4">
          <label className="block text-gray-300">Comment</label>
          <textarea
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            className="w-full rounded-md bg-gray-800 p-2 text-white"
            rows={4}
          ></textarea>
        </div>
        <button type="submit" className="mt-4 rounded-full bg-cyan-500 px-4 py-2 text-white hover:bg-cyan-600">Submit Review</button>
      </form>
    </div>
  );
};

export default Reviews;
