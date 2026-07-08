import './globals.css';

export default function Home() {
    return (
        <main className="page">
            <header className="topbar">
                <strong className="brand">LinguaLearn</strong>
                <nav className="nav">
                    <a href="#">Home</a>
                    <a href="#">Courses</a>
                    <a href="#">Log in</a>
                    <a href="#">Sign up</a>
                </nav>
            </header>

            <section className="hero">
                <div className="hero-copy">
                    <p className="eyebrow">Learn a new skill in just weeks</p>
                    <h1>Master everyday language with real lessons that feel friendly.</h1>
                    <p className="hero-text">
                        Build confidence, practice faster, and keep going with bite-sized courses.
                    </p>
                    <div className="hero-buttons">
                        <button>Start your course</button>
                        <button className="secondary">Browse all classes</button>
                    </div>
                </div>
            </section>

            <section className="content-grid">
                <article className="course-card">
                    <div className="course-hero">
                        <span className="tag">Best seller</span>
                        <h2>Conversation fluency for everyday life</h2>
                        <p className="meta">with instructor Mia Chen</p>
                    </div>
                    <div className="course-info">
                        <p>
                            This course helps learners practice real-world dialogs for travel, work, and
                            everyday chats. Watch videos, complete quick drills, and get feedback at every step.
                        </p>
                        <ul>
                            <li>14:30 total duration</li>
                            <li>30-Day Money-Back Guarantee</li>
                            <li>Last updated 3/5/2026</li>
                        </ul>
                    </div>

                    <div className="purchase-card">
                        <div>
                            <strong>$49.99</strong>
                            <p>4.7 rating • 437,412 ratings</p>
                        </div>
                        <div className="button-row">
                            <button>Add to cart</button>
                            <button className="secondary">Buy now</button>
                        </div>
                    </div>

                    <div className="notice-card">
                        <p className="notice-title">Added to cart</p>
                        <p>Your items are waiting in the cart, ready for checkout.</p>
                    </div>
                </article>

                <aside className="sidebar">
                    <div className="review-card">
                        <p className="section-label">Student review</p>
                        <p className="review-text">
                            “The lessons are short, clear, and the practice examples feel like real conversation.
                            I can already ask for directions with confidence.”
                        </p>
                        <p className="review-author">— Aria, 67 hours completed</p>
                    </div>

                    <form className="signup-form">
                        <label htmlFor="email">Join the waiting list</label>
                        <input id="email" type="email" placeholder="Enter your email" />
                        <p className="error">This field is required</p>
                        <button type="button">Enroll now</button>
                    </form>
                </aside>
            </section>

            <section className="document-card">
                <h3>Enrollment confirmation</h3>
                <p>
                    Hello Mia,
                    <br />
                    Thank you for enrolling in the course. Your spot is confirmed and your first lesson is
                    ready to start.
                </p>
                <p>
                    Course: Conversation fluency for everyday life
                    <br />
                    Start date: 03/05/2026
                    <br />
                    Access: Full course materials and community support
                </p>
            </section>

            <section className="certificate-card">
                <h3>Certificate preview</h3>
                <p>You completed the course on 3/5/2026 with a final score of 92%.</p>
                <p>Download your certificate and share your progress.</p>
            </section>
        </main>
    );
}
