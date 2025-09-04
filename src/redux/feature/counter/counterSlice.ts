import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    count:0
}

const counterSlice = createSlice({
//     aikhane createSlice kii ? counterSlice  kii akti instance ?
// ChatGPT said:

// খুব ভালো প্রশ্ন করেছো ✅

// আমরা ধাপে ধাপে দেখি:

// 1️⃣ createSlice কী?

// 👉 createSlice হলো Redux Toolkit-এর একটি ফাংশন।
// এটা আমাদের জন্য Redux-এর state + reducer + actions—এই তিনটিকে একসাথে তৈরি করে দেয়।

// অর্থাৎ, আগে Redux-এ state ও reducer আলাদাভাবে লিখতে হতো, আর action-creator আলাদা করে বানাতে হতো।
// কিন্তু createSlice এক ফাংশনের মাধ্যমেই সব বানিয়ে দেয়।

// 2️⃣ তাহলে counterSlice কী?

// 👉 counterSlice হলো একটি slice object।

// createSlice ফাংশন কল করার পর যেটা return হয়, সেটাই হলো এই slice object।
// এর ভেতরে থাকে:

// name → slice-এর নাম (counter)

// reducer → state update করার লজিক

// actions → action creators (যেমন increment, decrement, incrementByAmount)

// caseReducers → প্রতিটা action এর জন্য reducer ফাংশন

// 3️⃣ counterSlice কি instance?

// একভাবে বলতে পারো → হ্যাঁ, এটা হলো createSlice এর instance/object।
// কারণ তুমি createSlice function কে কল করলে → সেটা একটা object তৈরি করে দেয়।

// অর্থাৎ,

// const counterSlice = createSlice({...})


// মানে হলো তুমি counterSlice নামে একটা slice object বানিয়েছো।

// 4️⃣ আমরা আসলে কী ব্যবহার করি?

// counterSlice থেকে আমরা সাধারণত দুটি জিনিস export করি:

// Reducer

// export default counterSlice.reducer


// 👉 এটা store-এ যোগ হয়।

// Actions

// export const { increment, decrement, incrementByAmount } = counterSlice.actions


// 👉 এগুলো dispatch করার জন্য ব্যবহার করি।

// 📌 সংক্ষেপে:

// createSlice = Redux Toolkit-এর একটি helper function।

// counterSlice = সেই function থেকে তৈরি হওয়া slice object।

// এটা instance এর মতো behave করে।

// কাজ করার সময় আমরা reducer + actions আলাদা করে use করি।
    name: 'counter',
    initialState,
//     initialState ti ki reducer function er state naki slice er state ?

// ১️⃣ initialState কী?

// createSlice-এ যেই initialState দেওয়া হয়, সেটা ওই slice-এর state-এর প্রাথমিক মান।
// মানে → যখন Redux store তৈরি হয়, তখন এই মান দিয়েই slice-এর state initialize হয়।

// const initialState = { value: 0 }

// ২️⃣ এটা reducer function-এর state নাকি slice-এর state?

// 👉 উত্তর: Slice-এর state।

// Redux-এ প্রতিটা slice নিজের state ম্যানেজ করে।
// তাহলে,

// counterSlice তার নিজের একটা state রাখবে, যেটার initial মান হচ্ছে initialState।

// Reducer function গুলো (increment, decrement, ইত্যাদি) যখন চলে, তখন তারা ওই slice-এর state (মানে counter slice-এর state) আপডেট করে।

// ৩️⃣ Flow টা সহজভাবে:

// তুমি createSlice বানালে → Redux store-এ counter নামে একটা state তৈরি হলো।

// এর প্রাথমিক মান হলো initialState।

// Reducer functions (increment, decrement) যখন ট্রিগার হয় → তারা counter slice-এর state আপডেট করে।
    reducers:{
        // redux e joto state ache shobgulp state er access aii function er moddhe state e pabo
        incriment:(state,action)=>{
            state.count += action.payload
         },//reducers অবজেক্টের ভেতরে থাকা প্রতিটা function কে বলা হয় 👉 case reducer function।

// আর পুরো slice থেকে তৈরি হওয়া জিনিসকে বলা হয় 👉 main reducer function (counterSlice.reducer)।
        dicrement:(state)=>{
            state.count -= 1
        }
    } //reducer akta slice er anksho
}) // Slice 👉 Redux Toolkit এ এমন একটি "প্যাকেজড" অবজেক্ট, যেখানে initial state, reducer functions, আর action creators একসাথে থাকে।

 export const {incriment, dicrement} = counterSlice.actions // reducers er vitore protita function ak ak ta action
//  🔹 Redux এ Action কী?

// Action হলো একটা সাধারণ JavaScript object, যেটা store-এ বলে দেয় কি ঘটতে যাচ্ছে।

// উদাহরণ:

// { type: "counter/increment" }
// { type: "counter/decrement" }


// এখানে type property সবসময় লাগে। চাইলে payload ও থাকতে পারে।

// 🔹 Action Creator কী?

// 👉 Action Creator হলো একটা function, যেটা action object তৈরি করে দেয়।
// মানে, আমাদের বারবার হাতে { type: "..." } লিখতে হয় না, বরং function call করলেই action object রেডি হয়ে যায়।

// 🔹 সাধারণ Action Creator (without Redux Toolkit)
// const increment = () => {
//   return { type: "counter/increment" }
// }

// const decrement = () => {
//   return { type: "counter/decrement" }
// }


// এখানে increment() বা decrement() কল করলে সরাসরি action object তৈরি হবে।

// 🔹 Redux Toolkit এ Action Creator

// Redux Toolkit এর createSlice নিজে থেকেই action creators বানিয়ে দেয়।

// const counterSlice = createSlice({
//   name: "counter",
//   initialState: { count: 0 },
//   reducers: {
//     increment: (state) => {
//       state.count += 1
//     },
//     decrement: (state) => {
//       state.count -= 1
//     }
//   }
// })

// // Action creators automatically generated
// export const { increment, decrement } = counterSlice.actions


// এখন যদি তুমি increment() চালাও, তাহলে action object তৈরি হবে:

// console.log(increment())
// // Output: { type: "counter/increment" }

// 🔹 সারাংশ

// Action 👉 সাধারণ JS object (কি হবে তা বোঝায়)।

// Action Creator 👉 একটা function, যেটা সেই action object বানায়।

// Redux Toolkit → createSlice action creators বানিয়ে দেয় অটোমেটিক।


export default counterSlice.reducer //reducer tai export korlam keno ? ar nam reducers nah diye reducer keno dilam ? ar aii reducer ta ki ? 

// 🔹 ১. counterSlice.reducer export কেন করলাম?

// 👉 যখন তুমি createSlice ব্যবহার করো, তখন counterSlice অবজেক্টের মধ্যে অনেক জিনিস থাকে।
// এর মধ্যে গুরুত্বপূর্ণ property হলো:

// counterSlice.reducer → আসল reducer ফাংশন যেটা store এ use করা হবে।

// counterSlice.actions → action creators (যেমন increment, decrement)

// Redux store বানানোর সময় আমাদের একটা reducer function দিতে হয় (যেটা state update করবে)। তাই আমরা counterSlice.reducer export করি।

// 🔹 ২. নাম reducers না দিয়ে reducer কেন দেওয়া হলো?

// reducers (slice এর ভেতরের অবজেক্ট) হলো একটা collection of reducer functions (যেমন increment, decrement)।

// কিন্তু store এ একটাই "slice reducer" দরকার হয়।
// 👉 তাই Redux Toolkit পুরো slice থেকে একটা single reducer বানিয়ে দেয় → counterSlice.reducer

// অর্থাৎ —

// reducers = ছোট ছোট ফাংশনের অবজেক্ট

// reducer = তাদের কম্বাইন করে তৈরি চূড়ান্ত ফাংশন (যেটা state manage করবে)

// 🔹 ৩. এই reducer টা আসলে কী?

// Reducer হলো pure function, যেটা:

// (prevState, action) => newState


// মানে —

// আগের state নেয়

// একটা action নেয়

// তারপর নতুন state return করে

// counterSlice.reducer আসলে পুরো slice এর জন্য সেই function।




////export default counterSlice.reducer //reducers tai export korlam keno ? ar nam reducers nah diye reducer keno dilam ? ar aii reducer ta ki ? 
// ChatGPT said:

// চমৎকার প্রশ্ন 👍 আমি ধাপে ধাপে বুঝিয়ে দিচ্ছি —

// 🔹 ১. counterSlice.reducer export কেন করলাম?

// 👉 যখন তুমি createSlice ব্যবহার করো, তখন counterSlice অবজেক্টের মধ্যে অনেক জিনিস থাকে।
// এর মধ্যে গুরুত্বপূর্ণ property হলো:

// counterSlice.reducer → আসল reducer ফাংশন যেটা store এ use করা হবে।

// counterSlice.actions → action creators (যেমন increment, decrement)

// Redux store বানানোর সময় আমাদের একটা reducer function দিতে হয় (যেটা state update করবে)। তাই আমরা counterSlice.reducer export করি।

// 🔹 ২. নাম reducers না দিয়ে reducer কেন দেওয়া হলো?

// reducers (slice এর ভেতরের অবজেক্ট) হলো একটা collection of reducer functions (যেমন increment, decrement)।

// কিন্তু store এ একটাই "slice reducer" দরকার হয়।
// 👉 তাই Redux Toolkit পুরো slice থেকে একটা single reducer বানিয়ে দেয় → counterSlice.reducer

// অর্থাৎ —

// reducers = ছোট ছোট ফাংশনের অবজেক্ট

// reducer = তাদের কম্বাইন করে তৈরি চূড়ান্ত ফাংশন (যেটা state manage করবে)

// 🔹 ৩. এই reducer টা আসলে কী?

// Reducer হলো pure function, যেটা:

// (prevState, action) => newState


// মানে —

// আগের state নেয়

// একটা action নেয়

// তারপর নতুন state return করে

// counterSlice.reducer আসলে পুরো slice এর জন্য সেই function।

// ✅ সহজভাবে ধরো —

// reducers এর ভেতরে অনেক ছোট rules (increment, decrement) আছে।

// Redux Toolkit এগুলোকে জোড়া দিয়ে একটাই বড় function বানায়, নাম দেয় reducer।

// Store এ সেটাই use করা হয়।

// 👉 এখন আমি চাইলে তোমাকে counterSlice.reducer এর ভিতরের আসল function কেমন দেখতে হয় সেটা দেখাতে পারি।
// চাও কি আমি raw reducer function (Redux Toolkit যেটা internally বানায়) দেখাই?

// You said:
// action ar action creators er moddhe parthokko kii ?
// ChatGPT said:

// খুব সুন্দর প্রশ্ন করেছো 🙂
// চল ধাপে ধাপে বুঝি:

// 🔹 ১. Action কী?

// 👉 Action হলো একটা সাধারণ JavaScript object, যেটা state পরিবর্তনের description বহন করে।
// Action-এর দুইটা জিনিস থাকে:

// type → কোন কাজ হবে (একটা unique নাম/label)

// payload (optional) → কোন data নিয়ে কাজ হবে

// উদাহরণ:

// {
//   type: "counter/increment",
//   payload: 5
// }


// এইটা শুধু বর্ণনা করছে → কাউন্টার ৫ দ্বারা বাড়ানো হবে।
// Action কখনো state পরিবর্তন করে না, শুধু বলে দেয় কী করতে হবে।

// 🔹 ২. Action Creator কী?

// 👉 Action Creator হলো একটা function, যেটা ওই Action object তৈরি করে রিটার্ন করে।

// উদাহরণ:

// const increment = (value) => {
//   return {
//     type: "counter/increment",
//     payload: value
//   }
// }


// এখন যখন increment(5) কল করবো → এটা object বানাবে:

// { type: "counter/increment", payload: 5 }

// 🔹 ৩. Redux Toolkit এ কীভাবে কাজ করে?

// Redux Toolkit (RTK) এ আমরা createSlice ব্যবহার করি।

// তুমি যখন reducers এর ভেতরে function লিখো, যেমন:

// reducers: {
//   increment: (state) => { state.count += 1 },
//   decrement: (state) => { state.count -= 1 }
// }


// 👉 তখন RTK নিজে থেকেই increment আর decrement action creator বানায়।

// উদাহরণ:

// counterSlice.actions.increment()
// // রিটার্ন করে => { type: "counter/increment" }

// ✅ মূল পার্থক্য:

// Action = object (state পরিবর্তনের নির্দেশনা)

// Action Creator = function (যেটা ওই action object তৈরি করে দেয়)