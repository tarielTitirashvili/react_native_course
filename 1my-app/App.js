import { useState } from 'react'
import { StyleSheet, View, FlatList } from 'react-native'
import GoalItem from './components/goalItem'
import GoalInput from './components/goalInput'

export default function App() {
  const [goals, setGoals] = useState([
    {
      title: 'React Native',
      key: 'React Native',
      completed: true,
    },
    {
      title: "SQL DB's in details",
      key: "SQL DB's in details",
      completed: false,
    },
  ])

  const handlePressAddGoal = (goal) => {
    setGoals((prev) => [
      ...prev,
      { title: goal, key: Math.random(), completed: false },
    ])
  }

  const handleDeleteGoalItem = (key) => setGoals(goals.filter((goal) => goal.key !== key))
  const handleComplete = (key) => setGoals(goals.map(goal=> goal.key === key ? {...goal, completed: !goal.completed} : goal))

  return (
    <View style={styles.appContainer}>
      <GoalInput handlePressAddGoal={handlePressAddGoal} />
      <View style={styles.goalsContainer}>
        <FlatList
          // ! flatList has virtualization under the hood ScrollView is for non virtualized
          data={goals}
          renderItem={(itemData) => {
            return (
              <GoalItem
                item={itemData.item}
                handleDelete={handleDeleteGoalItem}
                handleComplete={handleComplete}
              />
            )
          }}
          style={{ width: '100%' }}
          alwaysBounceVertical
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  appContainer: {
    paddingTop: 80,
    paddingHorizontal: 16,
    alignItems: 'flex-end',
    flex: 1,
  },
  goalsContainer: {
    flex: 8,
    flexDirection: 'column',
    width: '100%',
    alignItems: 'flex-start',
  },
})
