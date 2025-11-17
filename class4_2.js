// Promise async/await
// Future then/catch

// console.log(1)
// setTimeout(() => console.log(2),1000) // runs after 1 sec
// console.log(3)

const delay = (ms,num) => {
    return new Promise(
        // (resolve, reject) => {
        //     setTimeout(() => {
        //         // reject(`Fail`)
        //         resolve(`Success`) // success statement/ callback
        //     }, ms) 
        // },
        (resolve, reject) => {
            setTimeout(() =>{
                if( num % 2 == 0) {
                resolve("Success")
            }
            else{
                reject("Failed")
            }
            },num)
        }
    )
}

// const promiseCall =  async() => {
//     console.log("Start")

//     try{
//         const res = await delay(2000) // blocking
//         console.log(res) // resolved value
//     }catch(err){
//         console.log(err) // rejected value
//     }
    

//     delay(2000) // non-blocking
//         .then(msg => console.log(msg)) // wait for promise to resolve
//         .catch(err => console.log(err)) // wait for promise to reject
//     console.log("End")
// }
// promiseCall()


// const sequentialPromise = async ()=> {
//     console.time("sequentialPromise")
//     const res1= await delay(3000)
//     console.log(res1)
//     const res2 = await delay(5000)
//     console.log(res2)
//     // wait time is sum of both
//     console.timeEnd("sequentialPromise")
// }
// sequentialPromise()

// const parallelPromise = async () => {
//     console.time("parallelPromise")
//     const [res1, res2] = await Promise.all([
//         delay(3000),
//         delay(5000)
//     ]) // wait time is the max of both
//     console.log(res1,res2)
//     console.timeEnd("parallelPromise")
// }

// Promise, on delay function add another arguments, num
// if num % 2 == 0, resolve after ms
// else reject after ms
// run this both parallelPromise and sequentialPromise functions
// simulate ( 1000, 1500, 2000, 2500, 3000)
// run this both parallely and swquentially
// make a new fuunction
// log the resolved and rejected values separetely
// using non - blocking .then, run 1000, 2000, 3000 sequentally

const parallelPromise = async () => {
    console.time("parallelPromise")
    const [res1, res2, res3, res4, res5] = await Promise.all([
        delay(1000),
        delay(1500),
        delay(2000),
        delay(2500),
        delay(3000)
    ]) // wait time is the max of both
    console.log(res1,res2, res3, res4, res5)
    console.timeEnd("parallelPromise")
}
// parallelPromise()

const sequentialPromise = async ()=> {
    console.time("sequentialPromise")
    const res1= await delay(1000)
    console.log(res1)
    const res2 = await delay(1500)
    console.log(res2)
    const res3 = await delay(2000)
    console.log(res3)
    const res4 = await delay(2500)
    console.log(res4)
    const res5 = await delay(3000)
    console.log(res5)
    // wait time is sum of both
    console.timeEnd("sequentialPromise")
}
// sequentialPromise()

delay(2000,2)
.then(res => {
    console.log(res)
    delay(1000,4)
    .then(res2 => {
        console.log(res2)
        delay(3000,5)
        .then(res3 => console.log(res3))
        .catch(err3 => console.log(err3))
    })
    .catch(err2 => console.log(err2))
})
.catch(err => console.log(err))