import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromCarRepairs from '../reducers/index';
import * as fromCarRepairsList from '../reducers/car-repairs-list.reducer';

export const selectCarRepairsState = createFeatureSelector<fromCarRepairs.State>(
  fromCarRepairs.carRepairsFeatureKey,
);

export const selectCarRepairsListState = createSelector(
  selectCarRepairsState,
  state => state[fromCarRepairsList.carRepairsListFeatureKey],
);

export const selectIsFetching = createSelector(
  selectCarRepairsListState,
  state => state.isFetching,
);

export const selectIsFetchingNeeded = createSelector(
  selectCarRepairsListState,
  state => !state.hasFetched && !state.isFetching && !state.hasError,
);

export const selectAllCarRepairs = createSelector(
  selectCarRepairsListState,
  fromCarRepairsList.selectAll,
);

export const selectNewRepairs = createSelector(
  selectAllCarRepairs,
  repairs => repairs.filter(r => r.state === 'New'),
);

export const selectInProgressRepairs = createSelector(
  selectAllCarRepairs,
  repairs => repairs.filter(r => r.state === 'In progress'),
);

export const selectDoneRepairs = createSelector(
  selectAllCarRepairs,
  repairs => repairs.filter(r => r.state === 'Done'),
);

export const selectTotalOfNewCarRepairs = createSelector(
  selectNewRepairs,
  repairs => repairs.length,
);

export const selectTotalOfInProgressCarRepairs = createSelector(
  selectInProgressRepairs,
  repairs => repairs.length,
);

export const selectTotalOfDoneCarRepairs = createSelector(
  selectDoneRepairs,
  repairs => repairs.length,
);

export const selectHasFetched = createSelector(
  selectCarRepairsListState,
  state => state.hasFetched,
);
