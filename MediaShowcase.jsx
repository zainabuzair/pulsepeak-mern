import React from "react";
export default function MediaShowcase() {
  return (
    <section className="grid-3" style={{ marginBottom: 20 }}>
      <div className="card">
        <img
          src="/assets/hero-training.jpg"
          alt="Athletic kettlebell and dumbbell training"
          style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 12 }}
        />
        <h3>Strength & Conditioning</h3>
        <p style={{ color: 'var(--muted)' }}>Track sets, reps, load progression, and PRs.</p>
      </div>
      <div className="card">
        <img
          src="/assets/meal-prep.jpg"
          alt="Balanced salmon and quinoa meal prep bowls"
          style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 12 }}
        />
        <h3>Precision Nutrition</h3>
        <p style={{ color: 'var(--muted)' }}>Log meals, macros, hydration, and daily targets.</p>
      </div>
      <div className="card">
        <video
          controls
          muted
          playsInline
          preload="metadata"
          poster="/assets/hero-training.jpg"
          style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 12 }}
        >
          <source src="/assets/mobility-guide.mp4" type="video/mp4" />
        </video>
        <h3>Guided Form & Recovery</h3>
        <p style={{ color: 'var(--muted)' }}>Drop your own MP4/WebM coaching clips into <code>public/assets/</code>.</p>
      </div>
    </section>
  );
}