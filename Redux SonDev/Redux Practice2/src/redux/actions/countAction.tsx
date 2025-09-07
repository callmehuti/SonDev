// JS object

export const increaseCountAction = (payload: number) => {
  return {
    type: "INCREMENT",
    payload
  }
}