import {
  USERDATA,
  LOADER,
  ALERTPOPUPMSG,
  SELECTEDSCREEN,
  CHECKNOTI,
} from './ActionType';

const initialState = {
  UserData: '',
  Loader: false,
  AlertPopupMsg: '',
  SelectedScreen: '',
  checkNoti: '',
};

export const mainreducer = (state = initialState, action) => {
  switch (action.type) {
    case USERDATA:
      return {...state, UserData: action.payload};
    case LOADER:
      return {...state, Loader: action.payload};
    case ALERTPOPUPMSG:
      return {...state, AlertPopupMsg: action.payload};
    case SELECTEDSCREEN:
      return {...state, SelectedScreen: action.payload};
    case CHECKNOTI:
      return {...state, checkNoti: action.payload};
    default:
      return state;
  }
};
