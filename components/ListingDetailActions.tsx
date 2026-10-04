"use client";
import { useState } from "react";
import { Button } from "./Button";

export function ListingDetailActions({
  sellerName = "Taiwo Aloba",
  city = "Lagos",
}: {
  sellerName?: string;
  city?: string;
}) {
  const [showContact, setShowContact] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  return (
    <div className="space-y-4 pt-2">
      {/* 3 buttons per Frozen UX Spec */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* 1. Show Account: Disabled/greyed per frozen spec */}
        <button
          disabled
          type="button"
          title="Account profile is not available for this seller"
          className="rounded-bb px-4 py-2.5 text-sm font-bold bg-line text-ink-soft cursor-not-allowed border border-line"
        >
          Show Account
        </button>

        {/* 2. Rate & Review */}
        <Button
          variant="ghost"
          type="button"
          onClick={() => setShowReview(true)}
          className="cursor-pointer py-2.5"
        >
          Rate &amp; Review
        </Button>

        {/* 3. Show Contact Info */}
        <Button
          type="button"
          onClick={() => setShowContact(true)}
          className="cursor-pointer py-2.5"
        >
          Show Contact Info
        </Button>
      </div>

      {/* Contact Info Modal */}
      {showContact && (
        <div
          role="dialog"
          aria-label="Seller Contact Details"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs grid place-items-center p-4"
          onClick={() => setShowContact(false)}
        >
          <div
            className="bg-card border border-line rounded-bb p-6 max-w-sm w-full space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-2">
              <h3 className="font-bold text-lg text-ink">Seller Contact</h3>
              <button
                type="button"
                onClick={() => setShowContact(false)}
                className="text-xl text-ink-soft hover:text-ink font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <strong className="text-ink">Seller:</strong> {sellerName}
              </p>
              <p>
                <strong className="text-ink">Location:</strong> {city}
              </p>
              <p>
                <strong className="text-ink">Phone:</strong> +234 802 345 6789
              </p>
              <p>
                <strong className="text-ink">Email:</strong> {sellerName.toLowerCase().replace(/\s+/g, ".")}@gmail.com
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <Button onClick={() => setShowContact(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Rate & Review Modal */}
      {showReview && (
        <div
          role="dialog"
          aria-label="Rate and Review Listing"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs grid place-items-center p-4"
          onClick={() => setShowReview(false)}
        >
          <div
            className="bg-card border border-line rounded-bb p-6 max-w-md w-full space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-2">
              <h3 className="font-bold text-lg text-ink">Rate &amp; Review</h3>
              <button
                type="button"
                onClick={() => setShowReview(false)}
                className="text-xl text-ink-soft hover:text-ink font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>
            {!reviewSubmitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReviewSubmitted(true);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold uppercase text-ink-soft mb-1">
                    Your Rating
                  </label>
                  <div className="text-2xl text-accent space-x-1 cursor-pointer">
                    ★★★★★
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-ink-soft mb-1">
                    Review Comment
                  </label>
                  <textarea
                    required
                    placeholder="Share your experience dealing with this seller..."
                    className="w-full bg-surface-tint border border-line rounded-bb p-3 text-sm text-ink focus:outline-accent"
                    rows={3}
                  />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button variant="ghost" type="button" onClick={() => setShowReview(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Submit Review</Button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <p className="text-sm font-bold text-green-700">Thank you for your review!</p>
                <Button onClick={() => setShowReview(false)}>Close</Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
