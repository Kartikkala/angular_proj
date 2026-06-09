import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as carRepairsListActions from '../actions/car-repairs-list.actions';
import { CarRepairsListService } from '../car-repairs-list.service';

@Injectable()
export class CarRepairsListEffects {
  public fetchCarRepairsList = createEffect(() =>
    this.actions$.pipe(
      ofType(carRepairsListActions.fetchCarRepairsList),
      switchMap(() =>
        this.carRepairsListService.fetchCarRepairs().pipe(
          map(carRepairs => carRepairsListActions.fetchCarRepairsListSuccess({ carRepairs })),
          catchError(() => of(carRepairsListActions.fetchCarRepairsListFail())),
        )
      ),
    ),
  );

  public advanceCarRepair = createEffect(() =>
    this.actions$.pipe(
      ofType(carRepairsListActions.advanceCarRepair),
      switchMap(({ carRepair }) =>
        this.carRepairsListService.advanceCarRepair(carRepair).pipe(
          map(updated => carRepairsListActions.advanceCarRepairSuccess({ carRepair: updated })),
          catchError(() => of(carRepairsListActions.advanceCarRepairFail())),
        )
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private carRepairsListService: CarRepairsListService,
  ) {}
}
