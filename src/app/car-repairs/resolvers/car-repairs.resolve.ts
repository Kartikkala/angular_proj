import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, first, tap } from 'rxjs/operators';
import { fetchCarRepairsList } from '../actions/car-repairs-list.actions';
import { selectIsFetchingNeeded, selectHasFetched } from '../selectors/car-repairs.selectors';

@Injectable({ providedIn: 'root' })
export class CarRepairsResolve implements Resolve<any> {
  constructor(private store: Store) {}

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    return this.store.select(selectIsFetchingNeeded).pipe(
      tap(isFetchingNeeded => {
        if (isFetchingNeeded) {
          this.store.dispatch(fetchCarRepairsList());
        }
      }),
      filter(isFetchingNeeded => !isFetchingNeeded),
      first(),
    );
  }
}
