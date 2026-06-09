import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { CarRepair } from '../model/car-repair.model';
import * as CarRepairsListActions from '../actions/car-repairs-list.actions';

export const carRepairsListFeatureKey = 'carRepairsList';

export interface State extends EntityState<CarRepair> {
  isFetching: boolean;
  hasError: boolean;
  hasFetched: boolean;
}

export const adapter: EntityAdapter<CarRepair> = createEntityAdapter<CarRepair>({
  selectId: (carRepair: CarRepair) => carRepair.jobNumber,
});

export const initialState: State = adapter.getInitialState({
  isFetching: false,
  hasError: false,
  hasFetched: false,
});

export const reducer = createReducer(
  initialState,
  on(CarRepairsListActions.fetchCarRepairsList, (state) => ({
    ...state,
    isFetching: true,
    hasError: false,
  })),
  on(CarRepairsListActions.fetchCarRepairsListSuccess, (state, { carRepairs }) =>
    adapter.setAll(carRepairs, {
      ...state,
      isFetching: false,
      hasFetched: true,
    })
  ),
  on(CarRepairsListActions.fetchCarRepairsListFail, (state) => ({
    ...state,
    isFetching: false,
    hasError: true,
  })),
  on(CarRepairsListActions.advanceCarRepairSuccess, (state, { carRepair }) =>
    adapter.upsertOne(carRepair, state)
  ),
  on(CarRepairsListActions.advanceCarRepairFail, (state) => ({
    ...state,
    hasError: true,
  })),
);

export const { selectAll } = adapter.getSelectors();
