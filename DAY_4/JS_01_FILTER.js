const users = [
    { id: 1, name: "Siv", age: 22, role: "user", isActive: true },
    { id: 2, name: "Rahul", age: 17, role: "user", isActive: false },
    { id: 3, name: "Mehul", age: 25, role: "admin", isActive: true },
    { id: 4, name: "Amit", age: 30, role: "user", isActive: true },
    { id: 5, name: "Neha", age: 19, role: "manager", isActive: false }
]

const tasks = [
    { id: 101, title: "Learn JS", completed: false, priority: "high", userId: 1 },
    { id: 102, title: "Gym", completed: true, priority: "low", userId: 2 },
    { id: 103, title: "Build API", completed: false, priority: "high", userId: 1 },
    { id: 104, title: "Interview Prep", completed: true, priority: "medium", userId: 3 },
    { id: 105, title: "React Notes", completed: false, priority: "medium", userId: 4 }
]

const result = tasks.reduce((acc, task) => {
    const user = users.find(user => user.id === task.userId)
    const key = user.name

    if (!acc[key]) acc[key] = []
    acc[key].push(task.title)
    return acc
}, {})

console.log(result)





// const search = "api"

// const searchData = tasks
//     .filter(task => task.title.toLowerCase().includes(search.toLowerCase()))
//     .map(task => {
//         const userSearch = users.find(user => user.id === task.userId)
//         return {
//             id: task.id,
//             title: task.title,
//             user: userSearch.name
//         }
//     })

// console.log(searchData)





// const order = { high: 3, medium: 2, low: 1 }

// const result = tasks
//     .filter(task => task.completed === false)
//     .sort((a, b) => order[b.priority] - order[a.priority])
// // console.log(result.map(task => task.priority))
// console.log(result)
// const result = users.filter(user => user.isActive).map(user => {
//     const userTasks = tasks.filter(task => task.userId === user.id).map(task => task.title)
//     return {
//         id: user.id,
//         name: user.name,
//         tasks: userTasks
//     }
// })

// console.log(result)

// const output = users.map(user => {
//     const userTasks = tasks.filter(task => task.userId === user.id)

//     return {
//         id: user.id,
//         name: user.name,
//         taskCount: userTasks.length
//     }
// })

// console.log(output)



// const result = tasks.map(task => {
//     const user = users.find(user => user.id === task.userId)

//     return {
//         id: task.id,
//         title: task.title,
//         user: user ? user.name : "Unknown"
//     }
// })

// console.log(result)
// const activeUsers = users.filter(user => user.isActive)
// console.log(activeUsers)

// const age_18_plus = users.filter(user => user.age >= 18)
// console.log(age_18_plus)

// const username = users.map(user => user.name.toLowerCase())
// console.log(username)

// const findAdmin = users.filter(user => user.role == "admin")
// console.log(findAdmin)

// const findAdmin1 = users.find(user => user.role == "admin")
// console.log(findAdmin1)

// const inActiveUsers = users.some(user => user.isActive === false)
// console.log(inActiveUsers)

// const allUsersAge_18_Plus = users.every(user => user.age >= 18)
// console.log(allUsersAge_18_Plus)

// const inCompleteTasks = tasks.filter(task => task.completed === false)
// const inCompleteTasksList = inCompleteTasks.map(task => task.title)
// console.log(inCompleteTasksList)

// const completedCount = tasks.reduce((sum, task) => {
//     return sum + (task.completed ? 1 : 0)
// }, 0)
// console.log(completedCount)

// const priority = tasks.reduce((acc, task) => {
//     acc[task.priority] = (acc[task.priority] || 0) + 1
//     return acc
// }, {})

// console.log(priority)

// const completedStatus = tasks.reduce((acc, task) => {
//     acc[task.completed] = (acc[task.completed] || 0) + 1
//     return acc
// }, {})

// console.log(completedStatus)

