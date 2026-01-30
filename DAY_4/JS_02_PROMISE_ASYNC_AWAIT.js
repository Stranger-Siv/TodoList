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

const getUser = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Siv" })
        }, 1000)
    })
}

const getTask = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Learn JS", "Build API"])
        }, 2000)
    })
}

const run = async () => {
    const [user, task] = await Promise.all([getUser(), getTask()])
    console.log("User:", user.name)
    console.log("Tasks:", task.join(", "))

}
run()











// const p1 = new Promise((resolve, reject) => {
//     resolve("Success")
// })

// p1.then(data => {
//     console.log(data)
// })

// const p2 = new Promise((resolve, reject) => {
//     reject("Failed")
// })


// p2.catch(err => {
//     console.log(err)
// })
// const p3 = new Promise((resolve, reject) => {
//     resolve(10)
// })

// const run = async () => {
//     const data = await p3
//     console.log("Results:", data)
// }

// run()

// const getData = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ msg: "data loaded" })
//         }, 2000)
//     })
// }

// const run = async () => {
//     const data = await getData()
//     console.log(data)
// }

// run()

// const p5 = new Promise(resolve => resolve(5))

// p5.then(n => n * 2).then(n => n + 10).then(result => console.log(result))
