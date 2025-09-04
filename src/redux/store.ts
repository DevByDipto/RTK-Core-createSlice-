import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./feature/counter/counterSlice";    
import logger from "./middlewares/looger";

const store = configureStore({
    reducer:{
        counter: counterReducer
    }, // store er reducer ar slice er vitor likha reduucers er moddhe parthokko kii ?
    //সহজ ভাষায় পার্থক্য

// slice এর reducers (object) 👉 প্রতিটি action এর logic (increment, decrement ইত্যাদি)।

// slice.reducer (function) 👉 ওই সব logic গুলো মিলিয়ে বানানো single reducer function।

// store এর reducer (object) 👉 পুরো অ্যাপের জন্য সব slice reducer একসাথে জোড়া দেওয়া।
middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
})

export default store;

export type RootState = ReturnType<typeof store.getState> 
export type AppDispatch = typeof store.dispatch

// export type RootState = ReturnType<typeof store.getState> //aii line tar mane kii ?

// খুব ভালো প্রশ্ন! 👍
// চল ধাপে ধাপে বুঝি—

// 🔹 Line:
// export type RootState = ReturnType<typeof store.getState>

// ১. store.getState কী?

// store হচ্ছে তোমার Redux store।

// store.getState() হল একটি function, যা পুরো store এর বর্তমান state রিটার্ন করে।

// উদাহরণ, যদি তোমার store এ counter slice থাকে:

// store.getState()
// // Output: { counter: { count: 0 } }

// ২. typeof store.getState

// typeof TypeScript এর operator।

// এটি দেখে store.getState কোন type এর function।

// কিন্তু এটি function type নয়, এটি store.getState এর type (একটা function) বুঝতে সাহায্য করে।

// ৩. ReturnType<...>

// TypeScript এর utility type।

// এটা একটি function type এর return type বের করে দেয়।

// অর্থাৎ, ReturnType<typeof store.getState> মানে —
// store.getState() যে object রিটার্ন করে, সেই object এর type।

// ৪. সব মিলিয়ে
// export type RootState = ReturnType<typeof store.getState>


// এটি তৈরি করে RootState নামের type।

// অর্থাৎ, পুরো Redux store এর state এর type।

// পরে আমরা useSelector বা অন্য জায়গায় type safety পেতে এটা ব্যবহার করি।

// উদাহরণ:

// const count = useSelector((state: RootState) => state.counter.count)


// এখানে state TypeScript বুঝতে পারছে —

// state.counter আছে

// state.counter.count number type

// 🔹 সংক্ষেপে

// store.getState() → পুরো state ফেরত দেয়

// typeof store.getState → function এর type বুঝায়

// ReturnType<typeof store.getState> → সেই function যা return করে তার object type বের করে

// RootState → পুরো store এর state type