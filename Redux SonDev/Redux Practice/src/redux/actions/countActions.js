export const depositAction = (payload) => {
  return {
    type: "DEPOSIT",
    payload
  }
}

export const withdrawAction = (payload) => {
  return {
    type: "WITHDRAW",
    payload
  }
}