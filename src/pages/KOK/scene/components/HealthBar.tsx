import {useState, useEffect} from "react"
import styles from "./healthBar.module.less"

interface HealthBarProps {
  current: number
  max: number
  showLabel?: boolean
  barHeight?: number
  animated?: boolean
}

const HealthBar = ({
  current,
  max,
  showLabel = true,
  barHeight = 24,
  animated = true,
}: HealthBarProps) => {
  const [displayHealth, setDisplayHealth] = useState(current)
  const percentage = (displayHealth / max) * 100

  useEffect(() => {
    if (animated) {
      setDisplayHealth(current)
    } else {
      setDisplayHealth(current)
    }
  }, [current, animated])

  const getBarColor = () => {
    if (percentage > 50) return "#10b981" // 绿色
    if (percentage > 25) return "#f59e0b" // 黄色
    return "#ef4444" // 红色
  }

  return (
    <div className="flex w-full items-center flex-nowrap">
      <div
        className={styles.healthBarBackground}
        style={{
          height: `${barHeight}px`,
        }}
      >
        <div
          className={styles.healthBarFill}
          style={{
            width: `${percentage}%`,
            backgroundColor: getBarColor(),
            height: "100%",
            transition: animated ? "width 0.3s ease-out" : "none",
          }}
        ></div>
      </div>

      {showLabel && (
        <div className={styles.healthBarLabel}>
          {displayHealth}/{max}
        </div>
      )}
    </div>
  )
}

export default HealthBar
