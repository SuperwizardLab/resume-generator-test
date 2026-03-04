import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => {
  return useDispatch() as AppDispatch;
};

export const useAppSelector = (selector: (state: RootState) => any) => {
  return useSelector(selector);
};
