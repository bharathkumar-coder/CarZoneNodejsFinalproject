export const initialState = {
  count: 0,
};

export function wishlistReducer(
  state,
  action
) {
  switch (action.type) {
    case "add":
      return {
        count: state.count + 1,
      };

    default:
      return state;
  }
}