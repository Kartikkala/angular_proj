import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CarRepair } from '../model/car-repair.model';
import { advanceCarRepair } from '../actions/car-repairs-list.actions';
import {
  selectNewRepairs,
  selectInProgressRepairs,
  selectDoneRepairs,
  selectIsFetching,
  selectHasFetched,
} from '../selectors/car-repairs.selectors';

@Component({
  selector: 'app-car-repairs-list',
  templateUrl: './car-repairs-list.component.html',
  styleUrls: ['./car-repairs-list.component.css'],
})
export class CarRepairsListComponent {
  public newRepairs$: Observable<CarRepair[]> = this.store.select(selectNewRepairs);
  public inProgressRepairs$: Observable<CarRepair[]> = this.store.select(selectInProgressRepairs);
  public doneRepairs$: Observable<CarRepair[]> = this.store.select(selectDoneRepairs);
  public isFetching$: Observable<boolean> = this.store.select(selectIsFetching);
  public hasFetched$: Observable<boolean> = this.store.select(selectHasFetched);

  constructor(private store: Store) {}

  public advanceCarRepair(carRepair: CarRepair) {
    this.store.dispatch(advanceCarRepair({ carRepair }));
  }
}
