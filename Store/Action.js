import {
  USERDATA,
  LOADER,
  ALERTPOPUPMSG,
  SELECTEDSCREEN,
  CHECKNOTI,
} from './ActionType';

export const UserData = data => {
  return {
    type: USERDATA,
    payload: data,
  };
};

export const Loader = data => {
  return {
    type: LOADER,
    payload: data,
  };
};

export const AlertPopupMsg = data => {
  return {
    type: ALERTPOPUPMSG,
    payload: data,
  };
};

export const SelectedScreen = data => {
  return {
    type: SELECTEDSCREEN,
    payload: data,
  };
};

export const checkNoti = data => {
  return {
    type: CHECKNOTI,
    payload: data,
  };
};
