import styles from './Options.module.css'

export default function Options({ onLeaveFeedback, onReset, totalFeedback }) {
  return (
    <div className={styles.options}>
      <button 
        className={`${styles.button} ${styles.good}`}
        onClick={() => onLeaveFeedback('good')}
      >
        Good
      </button>
      <button 
        className={`${styles.button} ${styles.neutral}`}
        onClick={() => onLeaveFeedback('neutral')}
      >
        Neutral
      </button>
      <button 
        className={`${styles.button} ${styles.bad}`}
        onClick={() => onLeaveFeedback('bad')}
      >
        Bad
      </button>
      {totalFeedback > 0 && (
        <button 
          className={`${styles.button} ${styles.reset}`}
          onClick={onReset}
        >
          Reset
        </button>
      )}
    </div>
  )
}