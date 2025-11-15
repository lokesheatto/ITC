export default function Reducer(state, action) {
      switch (action.type) {
          case 'increment':
              return state+1
          case 'decrement':
              return state-1;
          default:
              return console.log("NO type mentioned")
      }
}