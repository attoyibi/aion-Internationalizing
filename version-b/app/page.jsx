'use client';

import '../i18n';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

export default function Home() {
    const { t } = useTranslation();

    return (
        <main className="page">
            <header className="topbar">
                <strong className="brand">LinguaLearn</strong>
                <nav className="nav">
                    <a href="#">{t('nav.home')}</a>
                    <a href="#">{t('nav.courses')}</a>
                    <a href="#">{t('nav.login')}</a>
                    <a href="#">{t('nav.signup')}</a>
                </nav>
                <LanguageSelector />
            </header>

            <section className="hero">
                <div className="hero-copy">
                    {/* TODO(L2): localize this section */}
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
                        <span className="tag">{t('course.tag')}</span>
                        <h2>{t('course.title')}</h2>
                        <p className="meta">{t('course.meta')}</p>
                    </div>
                    <div className="course-info">
                        <p>{t('course.description')}</p>
                        <ul>
                            <li>{t('course.duration')}</li>
                            <li>{t('course.guarantee')}</li>
                            <li>{t('course.updated')}</li>
                        </ul>
                    </div>

                    <div className="purchase-card">
                        <div>
                            <strong>{t('course.price')}</strong>
                            <p>{t('course.rating')}</p>
                        </div>
                        <div className="button-row">
                            <button>{t('buttons.addToCart')}</button>
                            <button className="secondary">{t('buttons.buyNow')}</button>
                        </div>
                    </div>

                    <div className="notice-card">
                        <p className="notice-title">{t('notices.addedToCart')}</p>
                        <p>{t('notices.cartDetails')}</p>
                    </div>
                </article>

                <aside className="sidebar">
                    <div className="review-card">
                        <p className="section-label">{t('review.label')}</p>
                        <p className="review-text">{t('review.text')}</p>
                        <p className="review-author">{t('review.author')}</p>
                    </div>

                    <form className="signup-form">
                        <label htmlFor="email">{t('form.joinLabel')}</label>
                        <input id="email" type="email" placeholder={t('form.emailPlaceholder')} />
                        <p className="error">{t('form.error')}</p>
                        <button type="button">{t('buttons.enrollNow')}</button>
                    </form>
                </aside>
            </section>

            <section className="document-card">
                <h3>{t('document.title')}</h3>
                <p>{t('document.greeting')}</p>
                <p>{t('document.details')}</p>
            </section>

            <section className="certificate-card">
                <h3>{t('certificate.title')}</h3>
                <p>{t('certificate.summary')}</p>
                <p>{t('certificate.helpText')}</p>
            </section>
        </main>
    );
}
