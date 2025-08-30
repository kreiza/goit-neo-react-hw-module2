import { useState, useEffect } from 'react'
import Options from '../Options/Options.jsx'
import Feedback from '../Feedback/Feedback.jsx'
import Notification from '../Notification/Notification.jsx'
import styles from './App.module.css'

const STORAGE_KEY = 'feedback-stats'

export default function App() {
  const [feedback, setFeedback] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : { good: 0, neutral: 0, bad: 0 }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedback))
  }, [feedback])

  const updateFeedback = feedbackType => {
    setFeedback(prev => ({
      ...prev,
      [feedbackType]: prev[feedbackType] + 1
    }))
  }

  const resetFeedback = () => {
    setFeedback({ good: 0, neutral: 0, bad: 0 })
  }

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad
  const positiveFeedback = totalFeedback > 0 ? Math.round((feedback.good / totalFeedback) * 100) : 0

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Sip Happens Café</h1>
      <p className={styles.description}>
        Please leave your feedback about our service by selecting one of the options below.
      </p>
      
      <Options 
        onLeaveFeedback={updateFeedback}
        onReset={resetFeedback}
        totalFeedback={totalFeedback}
      />
      
      {totalFeedback > 0 ? (
        <Feedback 
          good={feedback.good}
          neutral={feedback.neutral}
          bad={feedback.bad}
          total={totalFeedback}
          positivePercentage={positiveFeedback}
        />
      ) : (
        <Notification message="No feedback given" />
      )}
    </div>
  )
}