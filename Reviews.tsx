import { Star, ThumbsUp, MessageCircle } from 'lucide-react';

const reviews = [
  {
    id: 1,
    author: "Sarah Johnson",
    rating: 5,
    date: "December 15, 2024",
    title: "Absolutely Beautiful!",
    content: "I ordered this necklace with a photo of my late grandmother, and it turned out absolutely stunning. The engraving is incredibly detailed and clear. I wear it every day and it's become my most treasured piece of jewelry.",
    helpful: 24,
    verified: true
  },
  {
    id: 2,
    author: "Michael Chen",
    rating: 5,
    date: "December 10, 2024",
    title: "Perfect Gift for My Wife",
    content: "Got this for our anniversary with a photo from our wedding day. My wife cried when she opened it. The quality is exceptional and the presentation was beautiful. Highly recommend!",
    helpful: 18,
    verified: true
  },
  {
    id: 3,
    author: "Emily Rodriguez",
    rating: 4,
    date: "December 5, 2024",
    title: "Great Quality, Slightly Long Wait",
    content: "The necklace itself is gorgeous and the engraving is very clear. My only small complaint is that it took about a week to arrive, but considering it's custom made, that's understandable. Worth the wait!",
    helpful: 12,
    verified: true
  }
];

export function Reviews() {
  return (
    <div className="py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl tracking-tight text-gray-900">Customer Reviews</h2>
        <button className="px-6 py-3 bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all">
          Write a Review
        </button>
      </div>

      {/* Rating Summary */}
      <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-8 border border-white/60 mb-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="text-center">
            <div className="text-6xl text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-2">
              4.9
            </div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <p className="text-gray-600">Based on 128 reviews</p>
          </div>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-12">{rating} star</span>
                <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-600 to-purple-600"
                    style={{ width: rating === 5 ? '85%' : rating === 4 ? '12%' : '3%' }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12">
                  {rating === 5 ? '109' : rating === 4 ? '15' : '4'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white/40 backdrop-blur-sm rounded-3xl p-6 border border-white/60">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-gray-900">{review.author}</h4>
                  {review.verified && (
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
              </div>
            </div>
            
            <h5 className="text-gray-900 mb-2">{review.title}</h5>
            <p className="text-gray-600 leading-relaxed mb-4">{review.content}</p>
            
            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-rose-600 transition-colors">
                <ThumbsUp className="w-4 h-4" />
                Helpful ({review.helpful})
              </button>
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-rose-600 transition-colors">
                <MessageCircle className="w-4 h-4" />
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button className="px-8 py-3 bg-white/60 backdrop-blur-sm border border-gray-300 rounded-full hover:shadow-md transition-all">
          Load More Reviews
        </button>
      </div>
    </div>
  );
}
