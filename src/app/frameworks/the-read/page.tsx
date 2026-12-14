import StructuredData from '@/components/StructuredData'
import { frameworkTerm } from '@/lib/structured-data'
import Link from 'next/link'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import PerceptionMap from '@/components/diagrams/PerceptionMap'

import { metadataFor } from '@/lib/metadata'

export const metadata = metadataFor('/frameworks/the-read')

export default function TheReadPage() {
  return (
    <>
      <StructuredData data={frameworkTerm('/frameworks/the-read')} />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="page-wrapper">
        <section className="fw-hero">
          <div className="fw-hero-inner">
            <span className="eyebrow">Framework</span>
            <h1>The Read™</h1>
            <p className="lead">
              See what the moment is really telling you.
            </p>
          </div>
        </section>

        <div className="fw-body">
          <div className="fw-main">
            <h2>What It Is</h2>
            <p>
              The Read™ is the framework behind <a href="https://deadreckon.io/diagnostic-leadership">Diagnostic Leadership</a>: seeing what is really happening before deciding what to do next.
            </p>
            <p>
              The name comes from the skill that separates exceptional leaders from
              competent ones: not intelligence, not experience, but the specific
              capacity to calibrate their perception against reality and update
              accordingly. The Read is a trained skill — not intuition, not
              personality, not experience. A disciplined practice of seeing clearly.
            </p>

            {/* Field diagram — the perception gap at the heart of The Read */}
            <div className="fw-diagram-container">
              <PerceptionMap width={480} height={320} />
              <p className="fw-diagram-caption">
                The gap between what is observed and what is interpreted — the core perceptual failure The Read addresses.
              </p>
            </div>

            <h2>Core Philosophy</h2>
            <p>
              Most leaders believe they are reading situations accurately. Most are not.
              They are reading through the filter of their own mental models, emotional
              reactions, and professional identities. The Read is a practice for
              recognizing when that filter is active — and for seeing past it.
            </p>
            <p>
              The framework is built around a central distinction: symptoms versus
              signals. Most leaders treat symptoms — the visible expressions of
              organizational dysfunction — as the problem. The Read trains leaders
              to look for the signals that are generating those symptoms, and to
              choose the intervention the moment actually needs.
            </p>

            <h2>Read the situation before you choose the response.</h2>
            <p>
              The Read™ is the framework behind Diagnostic Leadership, the discipline Jeremiah Gardner introduces in <em>The Read: Diagnostic Leadership and How Leaders See What's Really Happening Before They Act</em> (Halocline Press, February 9, 2027). It rests on three questions:
            </p>
            <ul>
              <li><strong>What do I see?</strong> Separate the evidence from the story you're telling about it.</li>
              <li><strong>What is driving it?</strong> Test competing explanations, including your own contribution.</li>
              <li><strong>What does the moment need?</strong> Choose the role and the move that fit.</li>
            </ul>
            <p>
              <Link href="https://www.haloclinepress.com/books/the-read">Explore the book →</Link>
              {' · '}
              <a href="/freechapter">Read Chapter 1 free →</a>
              {' · '}
              <a href="https://www.amazon.com/dp/B0HSKDQZ8L">Preorder on Kindle →</a>
              {' · '}
              <Link href="https://deadreckon.io/diagnostic-leadership">What is Diagnostic Leadership? →</Link>
              {' · '}
              <Link href="https://deadreckon.io/programs">Bring it to your team with DeadReckon →</Link>
            </p>

            <h2>Practical Application</h2>
            <p>
              The Read becomes most valuable in high-stakes situations: board
              conversations, organizational transformations, negotiations, and
              crisis moments where the cost of misreading is highest. It is
              developed through coaching, structured exercises, and case analysis.
            </p>
          </div>

          <aside className="fw-sidebar">
            <div className="fw-sidebar-section">
              <h4>Field Work Evidence</h4>
              <div className="fw-expedition-list">
              <div className="fw-expedition-item">
                <Link href="/expeditions" className="fw-expedition-link">
                  <span className="fw-exp-name">Roche Diabetes Care</span>
                  <span className="fw-exp-sub">Organizational Navigation</span>
                </Link>
                <span className="fw-exp-tag">Healthcare</span>
              </div>
              <div className="fw-expedition-item">
                <Link href="/expeditions" className="fw-expedition-link">
                  <span className="fw-exp-name">Genentech PHC</span>
                  <span className="fw-exp-sub">Product & Customer System Design</span>
                </Link>
                <span className="fw-exp-tag">Biopharma</span>
              </div>
              <div className="fw-expedition-item">
                <Link href="/expeditions" className="fw-expedition-link">
                  <span className="fw-exp-name">Nike Innovation Lab</span>
                  <span className="fw-exp-sub">Exploration Systems</span>
                </Link>
                <span className="fw-exp-tag">Consumer</span>
              </div>
              </div>
            </div>
            <div className="fw-sidebar-section">
              <h4>Explore Further</h4>
              <Link href="/frameworks">← All Frameworks</Link>
              <Link href="/frameworks/goldline">Goldline™</Link>
              <Link href="/frameworks/the-search">The Search System™</Link>
            </div>
            <div className="fw-sidebar-section">
              <h4>Related</h4>
              <Link href="/articles">Articles</Link>
              <Link href="/media">Speaking & Media</Link>
            </div>
          </aside>
        </div>

      </main>
      <SiteFooter />
    </>
  )
}