import { urlFor } from "@/lib/sanity";
import type { Review } from "@/lib/queries";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="review-card">
      <div className="review-stars">
        {Array.from({ length: review.rating }).map((_, i) => (
          <span key={i}>★</span>
        ))}
        {Array.from({ length: 5 - review.rating }).map((_, i) => (
          <span key={i} style={{ opacity: 0.2 }}>
            ★
          </span>
        ))}
      </div>
      <p className="review-text">"{review.reviewText}"</p>
      <div className="review-author">
        <div className="review-avatar">
          {review.avatar ? (
            <img
              src={urlFor(review.avatar).width(80).height(80).url()}
              alt={review.clientName}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            review.clientName.charAt(0)
          )}
        </div>
        <div className="review-author-info">
          <h4>{review.clientName}</h4>
          <p>
            {[review.clientRole, review.company].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}
